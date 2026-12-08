// SPEC LINK: docs/specs/00-architecture/117_maxbld_brand.md §5 (the mark survives circular masking; clear space equal to the height of the "M"),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-02 (generated images, never hand-drawn).
//
// task-512 McApp card 10b (PLAN-512-v4 C2; RR-0785 item 4, MORNING-DECISIONS.md:4117; RR-0786, :4123, the approved preview icon-preview.html:27-32;
// RR-0783, :4104) · the pure SVG builders of scripts/surfaces/brand-images.ts (no browser, no image library here):
//   (a) GEOMETRY holds the approved preview's numbers and the Opening's large lockup at 3 px per pt;
//   (b) the house path, its colour and stroke; no rect but the icon's full paper ground; the icon on paper, the adaptive and splash images transparent;
//   (c) each builder is two-tone, Max #1d1b18 and BLD #b45309 in separate tspans; the splash tagline is Lot Intelligence in capitals in #4d4841;
//   (d) every declared corner of the scaled adaptive stack lies inside radius 313 (the 626 circle); the icon keeps the M-height clear space;
//   (e) binding note 3: each splash line's farthest glyph corner lies inside the 192 dp circle (radius 288 px);
//   (f) planted: a rect border, BLD in ink, the adaptive stack at 0.9 and a missing tagline are each found.
//   (g) task-512 C3, the written assets, decoded with node:zlib (never the files' own hashes): icon.png has paper corners and keeps every non-paper
//       pixel inside [123, 901] (the M-height clear space, Spec 117 §5); the adaptive alpha is 0 outside the 626 circle; the splash alpha is 0 outside
//       radius 288 px; the icon is not the task-313 file.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { describe, expect, it } from 'vitest';
import {
  GEOMETRY, adaptiveOutside, adaptiveSvg, clearSpaceOutside, iconSvg, splashLines, splashOutside, splashSvg, stackCorners, svgProblems,
} from '../../../scripts/surfaces/brand-images';

describe('(a) GEOMETRY: the approved numbers', () => {
  it('the house, the lettering, the adaptive scale and the splash', () => {
    expect(GEOMETRY.house).toEqual({ d: 'M7 20V12l7-5 7 5v8', translate: [92, -18], scale: 30, strokeWidth: 2, join: 'round', cap: 'butt' });
    expect(GEOMETRY.text).toEqual({ x: 512, baseline: 822, size: 170, weight: 800, letterSpacing: -5.1 });
    expect(GEOMETRY.adaptive).toEqual({ scale: 0.71, centre: 512, circle: 626 });
    expect([GEOMETRY.paper, GEOMETRY.ink, GEOMETRY.bld, GEOMETRY.muted]).toEqual(['#f4f1eb', '#1d1b18', '#b45309', '#4d4841']);
    expect([GEOMETRY.splash.pxPerPt, GEOMETRY.splash.imageWidth, GEOMETRY.splash.canvas]).toEqual([3, 200, 600]);
    expect(GEOMETRY.splash.canvas).toBe(GEOMETRY.splash.pxPerPt * GEOMETRY.splash.imageWidth);
  });
  // task-523 C2 (dated 2026-12-07; RR-0896 item 1 "REduced the spacing between MaxBLD and Lot Intelligence and slightly reduce the font size of lot
  // Intelligence"; Small Pages v7 opening.html:87 .wm.big gap 2px, .t 12/16): prior title and pins kept as text: "tagline 42 px, gap 36 px", [132, 42, 36].
  it('the splash lockup matches OPENING_LOCKUP big: wordmark 132 px, tagline 36 px, gap 6 px, tracking -0.03 em and 0.16 em, centred', () => {
    const l = splashLines();
    expect([l.wordmark.size, l.tagline.size, l.gap]).toEqual([132, 36, 6]);
    expect([l.wordmark.spacing, l.tagline.spacing]).toEqual([132 * -0.03, 36 * 0.16]);
    expect(l.tagline.bottom - l.tagline.top).toBe(48);
    expect([GEOMETRY.splash.wordmarkWeight, GEOMETRY.splash.bldWeight]).toEqual([800, 900]);
    expect(l.wordmark.top + (l.tagline.bottom - l.wordmark.top) / 2).toBe(300);
  });
});

describe('(b), (c) the built SVGs', () => {
  it('icon, adaptive and splash have no content problem', () => {
    expect([...svgProblems('icon', iconSvg()), ...svgProblems('adaptive', adaptiveSvg()), ...svgProblems('splash', splashSvg())]).toEqual([]);
  });
  it('the house path is the landing house in #b45309, stroke 2 units, round joins, butt caps', () => {
    expect(iconSvg()).toContain('<path d="M7 20V12l7-5 7 5v8" fill="none" stroke="#b45309" stroke-width="2" stroke-linejoin="round" stroke-linecap="butt"/>');
    expect(iconSvg()).toContain('<g transform="translate(92,-18) scale(30)">');
  });
  it('the icon ground is paper, full bleed; the adaptive and splash images have no ground', () => {
    expect(iconSvg().match(/<rect\b[^>]*>/g)).toEqual(['<rect width="1024" height="1024" fill="#f4f1eb"/>']);
    expect(adaptiveSvg()).not.toContain('<rect');
    expect(splashSvg()).not.toContain('<rect');
    expect(adaptiveSvg()).toContain('<g transform="translate(512,512) scale(0.71) translate(-512,-512)">');
  });
  // task-523 C2 (the app draws BLD at 900, authPage.ts OPENING_LOCKUP; RR-0896 item 2 "Should Exactly match"): only the splash BLD goes to 900; Max and the
  // icon and adaptive builders stay 800. Prior pin kept as text: every builder carries the plain two-tone tspans.
  it('each builder is two-tone in separate tspans; the lettering is 170 px 800 at -5.1, centred at 512 on baseline 822', () => {
    for (const s of [iconSvg(), adaptiveSvg()]) expect(s).toContain('<tspan fill="#1d1b18">Max</tspan><tspan fill="#b45309">BLD</tspan>');
    expect(splashSvg()).toContain('<tspan fill="#1d1b18">Max</tspan><tspan fill="#b45309" font-weight="900">BLD</tspan>');
    expect(svgProblems('splash', splashSvg().replace(' font-weight="900">BLD', '>BLD'))).toEqual([]);
    expect(iconSvg()).toContain('x="512" y="822" text-anchor="middle"');
    expect(iconSvg()).toContain('font-weight="800" font-size="170" letter-spacing="-5.1"');
  });
  // task-523 C2: prior pin kept as text: 42 px, tracking 6.72.
  it('the splash tagline is LOT INTELLIGENCE at 36 px 600, tracking 5.76, in #4d4841; the wordmark 132 px 800 at -3.96', () => {
    expect(splashSvg()).toMatch(/font-weight="600" font-size="36" letter-spacing="5.76" fill="#4d4841">LOT INTELLIGENCE<\/text>/);
    expect(splashSvg()).toContain('font-weight="800" font-size="132" letter-spacing="-3.96"');
  });
});

describe('(d), (e) the circles and the clear space', () => {
  it('every scaled adaptive corner lies inside radius 313; the icon corners keep the clear space', () => {
    expect(stackCorners()).toHaveLength(8);
    expect(adaptiveOutside()).toEqual([]);
    expect(clearSpaceOutside()).toEqual([]);
  });
  it('binding note 3: each splash line\'s farthest glyph corner lies inside the 192 dp circle', () => {
    expect(splashOutside()).toEqual([]);
  });
});

describe('(f) planted defects are each found', () => {
  it('a rect border', () => {
    const s = iconSvg().replace('</svg>', '<rect x="8" y="8" width="1008" height="1008" fill="none" stroke="#b45309" stroke-width="16"/></svg>');
    expect(svgProblems('icon', s)).toEqual(["icon: a rect other than the icon's full paper ground"]);
    expect(svgProblems('adaptive', adaptiveSvg().replace('</svg>', '<rect width="10" height="10"/></svg>'))).toEqual(["adaptive: a rect other than the icon's full paper ground"]);
  });
  it('BLD in #1d1b18', () => {
    expect(svgProblems('icon', iconSvg({ ...GEOMETRY, bld: GEOMETRY.ink }))).toEqual(expect.arrayContaining(['icon: MaxBLD is not two-tone (Max #1d1b18, BLD #b45309)']));
  });
  it('the adaptive stack at 0.9 leaves the circle', () => {
    expect(adaptiveOutside({ ...GEOMETRY, adaptive: { ...GEOMETRY.adaptive, scale: 0.9 } }).length).toBeGreaterThan(0);
  });
  it('the splash tagline missing', () => {
    expect(svgProblems('splash', splashSvg().replace(/<text id="tagline"[\s\S]*?<\/text>/, ''))).toEqual(['splash: the tagline Lot Intelligence is missing']);
  });
  it('a splash line wider than the circle allows', () => {
    expect(splashOutside({ ...GEOMETRY, maxInkWidth: { ...GEOMETRY.maxInkWidth, splashTagline: 560 } })).toEqual(['splash tagline corner at 298 > 288']); // hypot(560 / 2, 102): the tagline box bottom is 102 px below the centre (task-523 C2: the lockup is 150 + 6 + 48 = 204 tall; prior 305.83 at 123)
  });
});

/** A minimal PNG reader: 8-bit, non-interlaced, colour type 2 (RGB) or 6 (RGBA), the five filter types. Returns RGBA rows. */
function decodePng(b: Buffer): { width: number; height: number; colourType: number; rgba: Uint8Array } {
  if (b.subarray(1, 4).toString('latin1') !== 'PNG') throw new Error('not a PNG');
  let at = 8, width = 0, height = 0, colourType = 0, depth = 0, interlace = 0;
  const idat: Buffer[] = [];
  while (at < b.length) {
    const len = b.readUInt32BE(at), type = b.subarray(at + 4, at + 8).toString('latin1'), data = b.subarray(at + 8, at + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); depth = data[8]!; colourType = data[9]!; interlace = data[12]!; }
    if (type === 'IDAT') idat.push(data);
    at += 12 + len;
  }
  if (depth !== 8 || interlace !== 0 || (colourType !== 2 && colourType !== 6)) throw new Error(`unsupported PNG: depth ${depth} type ${colourType} interlace ${interlace}`);
  const bpp = colourType === 6 ? 4 : 3, stride = width * bpp, raw = zlib.inflateSync(Buffer.concat(idat));
  const px = new Uint8Array(height * stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)]!, src = y * (stride + 1) + 1, row = y * stride, up = row - stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? px[row + x - bpp]! : 0, u = y > 0 ? px[up + x]! : 0, c = x >= bpp && y > 0 ? px[up + x - bpp]! : 0;
      const p = a + u - c, pa = Math.abs(p - a), pb = Math.abs(p - u), pc = Math.abs(p - c);
      const pred = f === 0 ? 0 : f === 1 ? a : f === 2 ? u : f === 3 ? (a + u) >> 1 : pa <= pb && pa <= pc ? a : pb <= pc ? u : c;
      px[row + x] = (raw[src + x]! + pred) & 255;
    }
  }
  const rgba = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) for (let k = 0; k < 4; k++) rgba[i * 4 + k] = k < bpp ? px[i * bpp + k]! : 255;
  return { width, height, colourType, rgba };
}

describe('(g) the written assets (task-512 C3)', () => {
  const ASSET = (n: string): Buffer => fs.readFileSync(path.resolve(__dirname, '../../../mobile/assets', n));
  /** Pixels (with their alpha) farther than r from the centre that are not transparent. */
  const outside = (img: ReturnType<typeof decodePng>, r: number): number => {
    let n = 0;
    for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) {
      if (img.rgba[(y * img.width + x) * 4 + 3] !== 0 && Math.hypot(x + 0.5 - img.width / 2, y + 0.5 - img.height / 2) > r) n++;
    }
    return n;
  };
  it('icon.png: 1024 RGB, the four corners paper #f4f1eb (no border), every non-paper pixel inside [123, 901]', () => {
    const img = decodePng(ASSET('icon.png'));
    expect([img.width, img.height, img.colourType]).toEqual([1024, 1024, 2]);
    const at = (x: number, y: number): string => '#' + [0, 1, 2].map((k) => img.rgba[(y * 1024 + x) * 4 + k]!.toString(16).padStart(2, '0')).join('');
    expect([at(0, 0), at(1023, 0), at(0, 1023), at(1023, 1023)]).toEqual(Array(4).fill('#f4f1eb'));
    let x0 = 1024, y0 = 1024, x1 = -1, y1 = -1;
    for (let y = 0; y < 1024; y++) for (let x = 0; x < 1024; x++) if (at(x, y) !== '#f4f1eb') { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    expect(x1).toBeGreaterThan(x0);
    expect([x0 >= 123, y0 >= 123, x1 <= 901, y1 <= 901]).toEqual([true, true, true, true]);
  });
  it('adaptive-icon.png: 1024 RGBA, alpha 0 outside the 626 circle', () => {
    const img = decodePng(ASSET('adaptive-icon.png'));
    expect([img.width, img.height, img.colourType]).toEqual([1024, 1024, 6]);
    expect(outside(img, 313)).toBe(0);
  });
  it('splash-lockup.png: 600 RGBA, alpha 0 outside radius 288 px of the centre (the 192 dp circle at 3 px per pt)', () => {
    const img = decodePng(ASSET('splash-lockup.png'));
    expect([img.width, img.height, img.colourType]).toEqual([600, 600, 6]);
    expect(outside(img, 288)).toBe(0);
  });
  it('planted: a pixel past the circle is found', () => {
    const img = decodePng(ASSET('adaptive-icon.png'));
    img.rgba[3] = 255;
    expect(outside(img, 313)).toBe(1);
  });
  it('the icon is not the task-313 house-mark file', () => {
    expect(crypto.createHash('sha256').update(ASSET('icon.png')).digest('hex')).not.toBe('4076f5c2515bf2b9b528990a2a4ed039c753e6449ab21f46c622e7dd9bc7f373');
  });
});
