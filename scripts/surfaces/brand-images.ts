#!/usr/bin/env tsx
// SPEC LINK: docs/specs/00-architecture/117_maxbld_brand.md §5 (the mark survives circular masking; the clear-space rule: padding equal to the height of
//            the "M") and its dated notes; docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-02 (generated, never hand-drawn).
//
// task-512 McApp card 10b (PLAN-512-v4 C2 and C3; RR-0785 item 4, MORNING-DECISIONS.md:4117, the card may add a script under scripts/surfaces; RR-0786,
// :4123, the approved preview ~/Buildo-scratch/mcfrontend/task-512-preview/icon-preview.html:27-32; RR-0783, :4104, the brand beneath the house inside the
// icon; RR-0575 (1) and (c), :2971) · the three brand images of the phone app, drawn as SVG by the pure builders below and rasterised:
//   mobile/assets/icon.png          1024, opaque, full-bleed paper #f4f1eb, the house above the two-tone MaxBLD (iOS; flattened to RGB);
//   mobile/assets/adaptive-icon.png 1024, transparent, the same stack scaled 0.71 about the centre, inside the 626 px circle (66/108 x 1024, Android's
//                                   adaptive-icon safe zone, a platform guideline outside the repo);
//   mobile/assets/splash-lockup.png 600, transparent, the Opening's large lockup at 3 px per pt (imageWidth 200 in app.json), inside the 192 dp circle.
// The builders and the checks are pure (no import of a browser or an image library): src/tests/surfaces/brand-images.logic.test.ts reads them.
// Render route (binding note 4, grounder Sanderling-Rule-S512, 2026-12-05): the approved preview was a browser drawing in the system face at weight 800,
// which sharp's librsvg cannot reach (it draws Helvetica Neue Bold), so the SVG is rasterised by the Chromium the repo already declares (root
// package.json playwright) and sharp only converts and flattens the result. macOS only: the approved face is the macOS system face (.SF NS) that the
// approved stack's -apple-system resolves to there; on another system the --preview face checks stop the script. Both libraries are loaded with a
// computed specifier inside main, so neither tsc nor the test resolves them.
//   node_modules/.bin/tsx scripts/surfaces/brand-images.ts --preview <dir>   the still and the face, width, circle and repeat checks; writes no asset
//   node_modules/.bin/tsx scripts/surfaces/brand-images.ts --write           the three assets; prints each sha256
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** The approved preview's numbers (icon-preview.html:27-32) and the Opening's large lockup (OPENING_LOCKUP, opening.html:87). */
export const GEOMETRY = {
  canvas: 1024,
  paper: '#f4f1eb', ink: '#1d1b18', bld: '#b45309', muted: '#4d4841',
  family: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Inter','Helvetica Neue',Arial,sans-serif",
  /** The landing-v11 house (src.html:417), path only, no rect. */
  house: { d: 'M7 20V12l7-5 7 5v8', translate: [92, -18] as [number, number], scale: 30, strokeWidth: 2, join: 'round', cap: 'butt' },
  text: { x: 512, baseline: 822, size: 170, weight: 800, letterSpacing: -5.1 },
  /** The M height: the cap height of the 170 px text (the system face's cap height is 0.70 em; 0.72 is taken, so the band is no tighter than real). */
  capHeightEm: 0.72,
  adaptive: { scale: 0.71, centre: 512, circle: 626 },
  splash: {
    pxPerPt: 3, imageWidth: 200, canvas: 600, circleDp: 192,
    // task-523 C2 (dated 2026-12-07; RR-0896 items 1 and 2; Small Pages v7 opening.html:87 .wm.big gap 2, .t 12/16): prior taglinePt 14, taglineLinePt 20,
    // gapPt 12, and BLD drawn at the wordmark weight. bldWeight: the app draws BLD at 900 (authPage.ts OPENING_LOCKUP.tail font-black); Max stays 800.
    wordmarkPt: 44, wordmarkLinePt: 50, wordmarkTrackEm: -0.03, wordmarkWeight: 800, bldWeight: 900,
    tagline: 'Lot Intelligence', taglinePt: 12, taglineLinePt: 16, taglineTrackEm: 0.16, taglineWeight: 600, gapPt: 2,
  },
  /** The ink widths the renderer may not exceed (px), measured on the macOS system face in Chromium (lane probe 2026-12-05: MaxBLD 170 px at 800 is
   *  620 wide) with a margin; --preview re-measures each line and stops when a render is wider, so the circle checks below never rest on a guess. */
  maxInkWidth: { icon: 624, splashWordmark: 492, splashTagline: 500 },
};
type G = typeof GEOMETRY;

const r2 = (n: number): string => String(Math.round(n * 100) / 100);
const houseSvg = (g: G): string => {
  const h = g.house;
  return `<g transform="translate(${h.translate[0]},${h.translate[1]}) scale(${h.scale})"><path d="${h.d}" fill="none" stroke="${g.bld}" stroke-width="${h.strokeWidth}" stroke-linejoin="${h.join}" stroke-linecap="${h.cap}"/></g>`;
};
/** task-523 C2: bldWeight (optional) draws BLD at its own weight (the splash only); absent, BLD takes the text weight (the icon and adaptive builders). */
const twoTone = (g: G, x: number, y: number, size: number, weight: number, spacing: number, id: string, bldWeight?: number): string =>
  `<text id="${id}" x="${r2(x)}" y="${r2(y)}" text-anchor="middle" font-family="${g.family}" font-weight="${weight}" font-size="${r2(size)}" letter-spacing="${r2(spacing)}"><tspan fill="${g.ink}">Max</tspan><tspan fill="${g.bld}"${bldWeight === undefined ? '' : ` font-weight="${bldWeight}"`}>BLD</tspan></text>`;
const stack = (g: G): string => houseSvg(g) + twoTone(g, g.text.x, g.text.baseline, g.text.size, g.text.weight, g.text.letterSpacing, 'wordmark');
const svg = (size: number, body: string): string => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${body}</svg>`;

/** icon.png: the paper ground, full bleed, then the stack. */
export const iconSvg = (g: G = GEOMETRY): string => svg(g.canvas, `<rect width="${g.canvas}" height="${g.canvas}" fill="${g.paper}"/>${stack(g)}`);
/** adaptive-icon.png: transparent; the stack scaled about the centre (Android paints the paper background from app.json). */
export const adaptiveSvg = (g: G = GEOMETRY): string => {
  const c = g.adaptive.centre;
  return svg(g.canvas, `<g transform="translate(${c},${c}) scale(${g.adaptive.scale}) translate(${-c},${-c})">${stack(g)}</g>`);
};

/** The splash lines in px: each line box and its baseline (the cap height centred in the line box, as the Opening's Text draws it). */
export function splashLines(g: G = GEOMETRY) {
  const s = g.splash;
  const px = (pt: number): number => pt * s.pxPerPt;
  const total = px(s.wordmarkLinePt) + px(s.gapPt) + px(s.taglineLinePt);
  const top = s.canvas / 2 - total / 2;
  const line = (boxTop: number, linePx: number, sizePx: number) => ({ top: boxTop, bottom: boxTop + linePx, baseline: boxTop + (linePx + sizePx * g.capHeightEm) / 2, size: sizePx });
  const wordmark = { ...line(top, px(s.wordmarkLinePt), px(s.wordmarkPt)), spacing: px(s.wordmarkPt) * s.wordmarkTrackEm };
  const tTop = top + px(s.wordmarkLinePt) + px(s.gapPt);
  const tagline = { ...line(tTop, px(s.taglineLinePt), px(s.taglinePt)), spacing: px(s.taglinePt) * s.taglineTrackEm };
  return { wordmark, tagline, gap: tTop - wordmark.bottom };
}
/** splash-lockup.png: transparent; the two-tone wordmark, then Lot Intelligence in capitals in the Opening's muted ink. */
export const splashSvg = (g: G = GEOMETRY): string => {
  const l = splashLines(g);
  const c = g.splash.canvas / 2;
  return svg(g.splash.canvas, twoTone(g, c, l.wordmark.baseline, l.wordmark.size, g.splash.wordmarkWeight, l.wordmark.spacing, 'wordmark', g.splash.bldWeight)
    + `<text id="tagline" x="${c}" y="${r2(l.tagline.baseline)}" text-anchor="middle" font-family="${g.family}" font-weight="${g.splash.taglineWeight}" font-size="${r2(l.tagline.size)}" letter-spacing="${r2(l.tagline.spacing)}" fill="${g.muted}">${g.splash.tagline.toUpperCase()}</text>`);
};

/** The corners of the stack's ink boxes before scaling: the stroked house box and the text box (max ink width, cap height above the baseline). */
export function stackCorners(g: G = GEOMETRY): Array<[number, number]> {
  const h = g.house;
  const pts = (h.d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
  // the path's absolute points: M7 20 V12 l7-5 7 5 v8 (one move, then relative steps), read as data
  const abs: Array<[number, number]> = [[pts[0]!, pts[1]!], [pts[0]!, pts[2]!], [pts[0]! + pts[3]!, pts[2]! + pts[4]!], [pts[0]! + pts[3]! + pts[5]!, pts[2]! + pts[4]! + pts[6]!], [pts[0]! + pts[3]! + pts[5]!, pts[2]! + pts[4]! + pts[6]! + pts[7]!]];
  const half = (h.strokeWidth * h.scale) / 2;
  const xs = abs.map(([x]) => h.translate[0] + x * h.scale), ys = abs.map(([, y]) => h.translate[1] + y * h.scale);
  const hb = [Math.min(...xs) - half, Math.min(...ys) - half, Math.max(...xs) + half, Math.max(...ys)];
  const w = g.maxInkWidth.icon / 2, top = g.text.baseline - g.text.size * g.capHeightEm;
  const tb = [g.text.x - w, top, g.text.x + w, g.text.baseline];
  return [hb, tb].flatMap(([x0, y0, x1, y1]) => [[x0!, y0!], [x1!, y0!], [x0!, y1!], [x1!, y1!]] as Array<[number, number]>);
}
/** The scaled adaptive anchors that fall outside the circle (radius circle/2), each with its distance. */
export function adaptiveOutside(g: G = GEOMETRY): string[] {
  const c = g.adaptive.centre, r = g.adaptive.circle / 2;
  return stackCorners(g).map(([x, y]) => [x, y, Math.hypot((x - c) * g.adaptive.scale, (y - c) * g.adaptive.scale)] as const)
    .filter(([, , d]) => d > r).map(([x, y, d]) => `adaptive corner ${r2(x)},${r2(y)} at ${r2(d)} > ${r}`);
}
/** The clear space: every ink corner of the icon lies within [M, canvas - M], M the cap height of the text. */
export function clearSpaceOutside(g: G = GEOMETRY): string[] {
  const m = g.text.size * g.capHeightEm;
  return stackCorners(g).filter(([x, y]) => x < m || y < m || x > g.canvas - m || y > g.canvas - m).map(([x, y]) => `icon corner ${r2(x)},${r2(y)} outside [${r2(m)}, ${r2(g.canvas - m)}]`);
}
/** Binding note 3: each splash line's farthest glyph corner (half its max ink width, its line box edge farthest from the centre) inside the 192 dp circle. */
export function splashOutside(g: G = GEOMETRY): string[] {
  const l = splashLines(g), c = g.splash.canvas / 2, r = (g.splash.circleDp / 2) * g.splash.pxPerPt;
  const rows: Array<[string, number, { top: number; bottom: number }]> = [['wordmark', g.maxInkWidth.splashWordmark, l.wordmark], ['tagline', g.maxInkWidth.splashTagline, l.tagline]];
  return rows.map(([name, w, b]) => [name, Math.hypot(w / 2, Math.max(Math.abs(b.top - c), Math.abs(b.bottom - c)))] as const)
    .filter(([, d]) => d > r).map(([name, d]) => `splash ${name} corner at ${r2(d)} > ${r}`);
}

/** The content rules on one built SVG: no rect but the icon's full ground, the house path and colour, the two-tone split, the splash tagline. */
export function svgProblems(kind: 'icon' | 'adaptive' | 'splash', s: string, g: G = GEOMETRY): string[] {
  const out: string[] = [];
  const rects = s.match(/<rect\b[^>]*>/g) ?? [];
  const ground = `<rect width="${g.canvas}" height="${g.canvas}" fill="${g.paper}"/>`;
  const allowed = kind === 'icon' ? [ground] : [];
  if (rects.length !== allowed.length || rects.some((x, i) => x !== allowed[i])) out.push(`${kind}: a rect other than the icon's full paper ground`);
  if (kind !== 'splash') {
    const paths = s.match(/<path\b[^>]*>/g) ?? [];
    if (paths.length !== 1 || !paths[0]!.includes(`d="${g.house.d}"`) || !paths[0]!.includes(`stroke="${g.bld}"`)) out.push(`${kind}: the house path is not the landing house in ${g.bld}`);
  }
  // task-523 C2: the BLD tspan may carry its own font-weight (the splash at 900).
  if (!new RegExp(`<tspan fill="${g.ink}">Max</tspan><tspan fill="${g.bld}"( font-weight="\\d+")?>BLD</tspan>`).test(s)) out.push(`${kind}: MaxBLD is not two-tone (Max ${g.ink}, BLD ${g.bld})`);
  if (kind === 'splash' && !s.includes(`fill="${g.muted}">${g.splash.tagline.toUpperCase()}</text>`)) out.push('splash: the tagline Lot Intelligence is missing');
  return out;
}

/* ------------------------------------------------------------------ main (only when executed) ------------------------------------------------------ */
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const ASSETS = { icon: 'mobile/assets/icon.png', adaptive: 'mobile/assets/adaptive-icon.png', splash: 'mobile/assets/splash-lockup.png' } as const;
const sha256 = (b: Buffer): string => crypto.createHash('sha256').update(b).digest('hex');
const spec = (name: string): string => name;
const fail = (msg: string): never => { console.error(`brand-images: STOP: ${msg}`); process.exit(1); };

async function main(argv: string[]): Promise<void> {
  const mode = argv[0];
  if (mode !== '--preview' && mode !== '--write') fail('usage: --preview <dir> | --write');
  const problems = [...svgProblems('icon', iconSvg()), ...svgProblems('adaptive', adaptiveSvg()), ...svgProblems('splash', splashSvg()), ...adaptiveOutside(), ...clearSpaceOutside(), ...splashOutside()];
  if (problems.length) fail(problems.join('; '));
  const sharp = (await import(spec('sharp'))).default as (b: Buffer) => any; // eslint-disable-line @typescript-eslint/no-explicit-any
  const { chromium } = (await import(spec('playwright'))) as { chromium: { launch: () => Promise<any> } }; // eslint-disable-line @typescript-eslint/no-explicit-any
  if (process.platform !== 'darwin') fail('macOS only: the approved face is the macOS system face');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  const draw = async (size: number, body: string, opaque = false): Promise<Buffer> => {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<!doctype html><html><head><style>html,body{margin:0;background:transparent}svg{display:block}</style></head><body>${body}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    const png: Buffer = await page.screenshot({ omitBackground: !opaque, clip: { x: 0, y: 0, width: size, height: size } });
    return opaque ? sharp(png).flatten({ background: GEOMETRY.paper }).removeAlpha().png().toBuffer() : sharp(png).ensureAlpha().png().toBuffer();
  };
  const ink = async (png: Buffer, cx: number, cy: number) => {
    const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let max = 0, x0 = Infinity, x1 = -1, y0 = Infinity, y1 = -1;
    for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] === 0) continue;
      max = Math.max(max, Math.hypot(x + 0.5 - cx, y + 0.5 - cy)); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    return { max, width: x1 - x0 + 1, box: [x0, y0, x1, y1] };
  };
  const face = async (): Promise<string> => {
    const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
    const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'tspan, text' });
    const names = new Set<string>();
    for (const id of nodeIds) for (const f of (await cdp.send('CSS.getPlatformFontsForNode', { nodeId: id })).fonts) names.add(`${f.familyName} (${f.postScriptName})`);
    return [...names].join(', ');
  };
  const t = GEOMETRY.text;
  const word = (w: number, fam: string): string => `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><text x="512" y="822" text-anchor="middle" font-family="${fam}" font-weight="${w}" font-size="${t.size}" letter-spacing="${t.letterSpacing}"><tspan>Max</tspan><tspan>BLD</tspan></text></svg>`;
  // the face checks (plan C2): a fallback face draws 800 as wide as 700, or as wide as the serif face
  const widths: Record<string, number> = {};
  const faces: Record<string, string> = {};
  for (const [k, w, fam] of [['700', 700, GEOMETRY.family], ['800', 800, GEOMETRY.family], ['serif', 800, 'serif']] as const) {
    widths[k] = (await ink(await draw(1024, word(w, fam)), 512, 512)).width; faces[k] = await face();
  }
  console.log(`face: 800 ${widths['800']} px (${faces['800']}); 700 ${widths['700']} px (${faces['700']}); serif ${widths.serif} px (${faces.serif})`);
  if (widths['800'] === widths['700'] || widths['800'] === widths.serif) fail('the 800 width equals the 700 or the serif width: a fallback face');
  const out = { icon: await draw(1024, iconSvg(), true), adaptive: await draw(1024, adaptiveSvg()), splash: await draw(GEOMETRY.splash.canvas, splashSvg()) };
  console.log(`render face: ${await face()}`);
  // the declared max ink widths hold on the render (each line drawn alone)
  const g = GEOMETRY, l = splashLines();
  const lineAlone = (which: 'wordmark' | 'tagline'): string => splashSvg().replace(which === 'wordmark' ? /<text id="tagline"[\s\S]*?<\/text>/ : /<text id="wordmark"[\s\S]*?<\/text>/, '');
  const measured = { icon: (await ink(await draw(1024, svg(1024, stack(g)).replace(/<g transform[\s\S]*?<\/g>/, '')), 512, 512)).width, splashWordmark: (await ink(await draw(600, lineAlone('wordmark')), 300, 300)).width, splashTagline: (await ink(await draw(600, lineAlone('tagline')), 300, 300)).width };
  console.log(`ink widths: ${JSON.stringify(measured)} (max ${JSON.stringify(g.maxInkWidth)}); splash gap ${l.gap} px`);
  for (const k of Object.keys(measured) as Array<keyof typeof measured>) if (measured[k] > g.maxInkWidth[k]) fail(`${k} ink ${measured[k]} px is wider than the declared ${g.maxInkWidth[k]}`);
  const ad = await ink(out.adaptive, 512, 512), sp = await ink(out.splash, 300, 300);
  console.log(`adaptive farthest ink ${ad.max.toFixed(1)} of ${g.adaptive.circle / 2}; splash farthest ink ${sp.max.toFixed(1)} of ${(g.splash.circleDp / 2) * g.splash.pxPerPt}`);
  if (ad.max > g.adaptive.circle / 2) fail('the adaptive ink leaves the circle');
  if (sp.max > (g.splash.circleDp / 2) * g.splash.pxPerPt) fail('the splash ink leaves the circle');
  // the same render twice: report whether the bytes repeat (no hash is pinned anywhere)
  const again = await draw(1024, iconSvg(), true);
  console.log(`repeat render of icon.png: ${sha256(again) === sha256(out.icon) ? 'identical bytes' : 'DIFFERENT bytes'}`);
  console.log(`sharp ${(sharp as unknown as { versions: Record<string, string> }).versions.sharp} (librsvg unused); chromium ${browser.version()}`);
  for (const k of ['icon', 'adaptive', 'splash'] as const) console.log(`sha256 ${ASSETS[k]} ${sha256(out[k])}`);
  if (mode === '--write') {
    for (const k of ['icon', 'adaptive', 'splash'] as const) fs.writeFileSync(path.join(REPO, ASSETS[k]), out[k]);
  } else {
    const dir = argv[1] ?? fail('--preview needs a folder');
    fs.mkdirSync(dir, { recursive: true });
    for (const k of ['icon', 'adaptive', 'splash'] as const) fs.writeFileSync(path.join(dir, path.basename(ASSETS[k])), out[k]);
    await stills(dir, out, sharp, draw);
  }
  await browser.close();
}

/** The still (plan S1): the icon under a rounded square at 1024, 180, 120, 87 and 60 px; the adaptive image under the 72/108 circle at 160 and 48 px;
 *  the splash on its 288 dp canvas under the 192 dp circle; the splash laid over the Opening loading frame at 390 pt. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function stills(dir: string, out: Record<'icon' | 'adaptive' | 'splash', Buffer>, sharp: (b: Buffer) => any, draw: (size: number, body: string, opaque?: boolean) => Promise<Buffer>): Promise<void> {
  const g = GEOMETRY;
  const mask = (size: number, shape: string): Buffer => Buffer.from(svg(size, shape));
  for (const px of [1024, 180, 120, 87, 60]) {
    const r = px * 0.2237;
    const img = await sharp(out.icon).resize(px, px).composite([{ input: mask(px, `<rect width="${px}" height="${px}" rx="${r}" ry="${r}"/>`), blend: 'dest-in' }]).png().toBuffer();
    fs.writeFileSync(path.join(dir, `still-icon-${px}.png`), img);
  }
  for (const px of [160, 48]) {
    const fg = await sharp(out.adaptive).resize(px, px).png().toBuffer();
    const img = await sharp({ create: { width: px, height: px, channels: 4, background: g.paper } } as never).composite([{ input: fg }, { input: mask(px, `<circle cx="${px / 2}" cy="${px / 2}" r="${(px * 72) / 108 / 2}"/>`), blend: 'dest-in' }]).png().toBuffer();
    fs.writeFileSync(path.join(dir, `still-adaptive-${px}.png`), img);
  }
  const canvas = 288 * g.splash.pxPerPt, img = g.splash.imageWidth * g.splash.pxPerPt;
  const splashStill = await sharp({ create: { width: canvas, height: canvas, channels: 4, background: g.paper } } as never)
    .composite([{ input: out.splash, left: (canvas - img) / 2, top: (canvas - img) / 2 }, { input: mask(canvas, `<circle cx="${canvas / 2}" cy="${canvas / 2}" r="${(g.splash.circleDp / 2) * g.splash.pxPerPt}"/>`), blend: 'dest-in' }]).png().toBuffer();
  fs.writeFileSync(path.join(dir, 'still-splash-android.png'), splashStill);
  // the Opening loading frame at 390 pt (x3): the column centred in the screen, as OPENING_LOCKUP draws it; the splash image centred over it at 50 %.
  // task-523 C2 (dated 2026-12-07): the frame follows the new OPENING_LOCKUP (wordmark mt 36, tagline 2 below at 12/16 and 1.92 px, Connecting… 13/20 16
  // below); prior frame kept as text: no wordmark margin, tagline 12 below at 14/20 and 2.24 px, Connecting… 16/24.
  const W = 390 * 3, H = 844 * 3, s = 3;
  const frame = `<div style="width:${W}px;height:${H}px;background:${g.paper};display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:${g.family.replace(/"/g, "'")}">`
    + `<div id="w" style="margin-top:${36 * s}px;font:800 ${44 * s}px/${50 * s}px ${g.family};letter-spacing:${-1.32 * s}px;color:${g.ink}">Max<span style="font-weight:900;color:${g.bld}">BLD</span></div>`
    + `<div id="t" style="margin-top:${2 * s}px;font:600 ${12 * s}px/${16 * s}px ${g.family};letter-spacing:${1.92 * s}px;text-transform:uppercase;color:${g.muted}">Lot Intelligence</div>`
    + `<div id="c" style="margin-top:${16 * s}px;font:400 ${13 * s}px/${20 * s}px ${g.family};color:${g.muted}">Connecting…</div></div>`;
  const opening = await draw(W > H ? W : H, frame, true);
  const crop = await sharp(opening).extract({ left: 0, top: 0, width: W, height: H }).png().toBuffer();
  const ov = await sharp(crop).composite([{ input: await sharp(out.splash).linear([1, 1, 1, 0.5], [0, 0, 0, 0]).png().toBuffer(), left: (W - img) / 2, top: (H - img) / 2 }]).png().toBuffer();
  fs.writeFileSync(path.join(dir, 'still-opening-overlay-390.png'), ov);
  // the measured hand-off: the Opening's wordmark line box top against the splash's, in pt (the Opening centres the lockup with Connecting… below it)
  const openingTop = (H - (36 + 50 + 2 + 16 + 16 + 20) * s) / 2 + 36 * s, splashTop = (H - img) / 2 + splashLines().wordmark.top;
  console.log(`hand-off: the Opening wordmark sits ${((splashTop - openingTop) / s).toFixed(1)} pt above the splash wordmark (Connecting… 16 + 20 pt below the tagline, balanced by the wordmark's 36 pt top margin)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((e: unknown) => fail(e instanceof Error ? e.message : String(e)));
}
