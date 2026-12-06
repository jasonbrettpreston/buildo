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
  it('the splash lockup matches OPENING_LOCKUP big: wordmark 132 px, tagline 42 px, gap 36 px, tracking -0.03 em and 0.16 em, centred', () => {
    const l = splashLines();
    expect([l.wordmark.size, l.tagline.size, l.gap]).toEqual([132, 42, 36]);
    expect([l.wordmark.spacing, l.tagline.spacing]).toEqual([132 * -0.03, 42 * 0.16]);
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
  it('each builder is two-tone in separate tspans; the lettering is 170 px 800 at -5.1, centred at 512 on baseline 822', () => {
    for (const s of [iconSvg(), adaptiveSvg(), splashSvg()]) expect(s).toContain('<tspan fill="#1d1b18">Max</tspan><tspan fill="#b45309">BLD</tspan>');
    expect(iconSvg()).toContain('x="512" y="822" text-anchor="middle"');
    expect(iconSvg()).toContain('font-weight="800" font-size="170" letter-spacing="-5.1"');
  });
  it('the splash tagline is LOT INTELLIGENCE at 42 px 600, tracking 6.72, in #4d4841; the wordmark 132 px 800 at -3.96', () => {
    expect(splashSvg()).toMatch(/font-weight="600" font-size="42" letter-spacing="6.72" fill="#4d4841">LOT INTELLIGENCE<\/text>/);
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
    expect(splashOutside({ ...GEOMETRY, maxInkWidth: { ...GEOMETRY.maxInkWidth, splashTagline: 560 } })).toEqual(['splash tagline corner at 305.83 > 288']); // hypot(560 / 2, 123): the tagline box bottom is 123 px below the centre
  });
});
