// SPEC LINK: docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 ("Animation / gesture": animation timing and motion stay on the
//            client), docs/specs/03-mobile/99_mobile_state_architecture.md (animation is one of the five client-side things)
//
// task-481 A2 (MF-109; RR-0609, MD:3128 "yes 8 options - the master will be the phone version."): the loading animation's data, held once. The
// timing table is the approved Processing demo's own (small-pages-v8/what-we-checked-demo.html:303) with each option's turn at 3,450 ms; the eight
// build sequences are the web port's rows (src/components/surfaces/web/sampleScene.ts specsAll, in the operator's order, RR-0518 MD:2687, both
// houseplexes, RR-0518 MD:2689); the turntable stops fall option after option (RR-0667 item 4, MD:3418 "4. yes"). Every value here is illustrative
// motion and drawing: no figure about a lot. The engine (mobile/src/lib/buildScene.ts) types no number of this table. After task-481 A2 this file is
// the master of the timing table and the eight sequences (F22); the marks 34,600 / 35,850 / 38,770 ms are derived from it, never typed.

/** The story's timing, in ms from the start (DEMO:303; options.each 3,450). Lengths are ms; height is metres; the shares are 0-1. */
export const BUILD_TIMING = {
  approach: { end: 4300, slowAtStreet: 0.55 },
  blockGlow: { in: 450, out: 2300, fade: 450 },
  lotTint: { in: 1900, fade: 550 },
  reframe: { start: 4500, dur: 900 },
  cityOut: { start: 3900, dur: 600 },
  lift: { start: 4150, dur: 900, height: 4.6 },
  facts: [[0, 850], [1050, 550], [1800, 550], [2550, 550], [3300, 550], [5200, 450], [5750, 450], [6300, 450], [7500, 450], [8200, 900]] as ReadonlyArray<readonly [number, number]>,
  factIn: 320, factPop: 280, count: 420, factScroll: 340,
  bylaw: { in: 4900, inDur: 420, roll: 5000, rollDur: 900, check: 5900, checkStep: 60, checkDur: 240, out: 6720, outDur: 260 },
  // frameDur: the camera's move from one option's frame to the next (DEMO:714); driftTail: the last option drifts on past the fold (DEMO:726)
  options: { start: 7000, each: 3450, turn: 1100, turnDelay: 300, drift: 0.45, reframeDur: 800, reframeLead: 170, labelOut: 200, labelIn: 380, countFrom: 200, countDur: 1250, countStart: 0.5, frameDur: 900, driftTail: 700 },
  fold: { clear: 320, card: 60, cardDur: 560, head: 300, headDur: 360, flip: 120, flipDur: 640, discOut: 60, discDur: 360, deal: 480, dealStep: 60, dealDur: 520, labelOut: 220 },
  readyAfterFold: 1250,
  readyMove: 420,
  readyIn: 320,
  hold: 2500,
  sheet: 560,
} as const;

/** The piece motions the sequences leave unsaid (sampleScene.ts piecesAt): a leaving piece lifts; an arriving piece morphs; a morph whose source is
 *  not on the plinth is re-timed as a drop, one after another. Lengths are ms; lift and drop are metres. */
export const BUILD_PIECE_MOTION = {
  outDefault: { lift: 6, d: 0, u: 360 },
  inDefault: { d: 0, u: 600 },
  retimeDrop: { drop: 6, d: 120, step: 190, u: 520 },
} as const;

/** The counter under each option (RR-0580, MD:2997: "it starts moving up slowly and keeps going until the number arrives like a roller on a pinball
 *  machine and it may need to rool back down"): risePerSec is the roll in sq ft a second; peakShare is the share of the turn's build (to its last
 *  piece) after which the roll eases to the target, up or back down. Illustrative motion only: the resting frame draws the server's text (Phase B). */
export const BUILD_ROLLER = { risePerSec: 480, peakShare: 0.75 } as const;

/** The eight options in the operator's order (RR-0518, MD:2687; option 8 RR-0674, MD:3451): keys, not display text (Phase A adds no page text). */
export const BUILD_OPTION_KEYS = [
  'detached_pitched',
  'detached_flat',
  'houseplex_4',
  'secondary_suite',
  'garden_suite',
  'laneway_suite',
  'renovation',
  'houseplex_6',
] as const;
export type BuildOptionKey = (typeof BUILD_OPTION_KEYS)[number];

/** The turntable stop of each option, in degrees (index = option n - 1): they only fall, so the turn never reverses (RR-0667 item 4). */
export const BUILD_STOPS = [118, 108, 100, 92, 80, 68, 56, 44] as const;
/** The city's angle before the first option turns (DEMO:333). */
export const BUILD_THETA_CITY = 128;
/** Each option's cover picture angle (sampleScene.ts ISO_TH; shared/iso-model.mjs). */
export const BUILD_THUMB_ANGLES = [116, 108, 100, 92, 80, 70, 96, 100] as const;

/** The camera (DEMO:703): the city and lot framings (target point in metres, scale) and the largest option scale. */
export const BUILD_CAMERA = {
  city: { T: [-30, -150, 0] as const, s: 0.5 },
  lot: { T: [3.8, 21, 2] as const, s: 4.6 },
  opts: { s: 7.5 },
  turntableRadius: 20,
  sideGutter: 28, discGutter: 16, heightShare: 0.72,
  fy: { start: 0.5, card: 0.3, options: 0.54 },
  houseCap: 1, accessoryCap: 0.85, accessoryFy: 0.04,
} as const;
/** The options whose frame is the pieces plus the house (spec.acc in the demo, DEMO:547, :552), not the whole lot. */
export const BUILD_ACCESSORY_OPTIONS = [5, 6] as const;

/** The city's fixed extents in metres (sampleScene.ts cityLayer): the lake, the waterfront and its edge; the blocks ran from i and j as below. */
export const BUILD_CITY = {
  lake: [-700, 600, -1000, 300] as const,
  waterfront: [-560, 420, 300, 760] as const,
  edge: [-560, 420, 300, 303] as const,
  blocksI: [-4, 3] as const,
  blocksJ: [-9, 2] as const,
  seed: 11,
} as const;

/** Materials, [sunlit, shade] hexes (DEMO:356-365; the cover pictures' palette: sampleScene.ts ISO_MAT). */
export const BUILD_MATERIALS = {
  ctx: ['#f4f2ee', '#cfcac1'],
  neu: ['#fff5e4', '#c99f62'],
  add: ['#ffe4b5', '#d9a35a'],
  suite: ['#f8b84a', '#b9680f'],
  slab: ['#ffffff', '#e0dcd4'],
  park: ['#eef0e3', '#cfd2c0'],
  city: ['#fefefc', '#d9d5cc'],
  tower: ['#ffffff', '#d6d1c7'],
} as const;
export type BuildMaterial = keyof typeof BUILD_MATERIALS;
export const BUILD_ISO_MATERIALS: Record<BuildMaterial, readonly [string, string]> = {
  ...BUILD_MATERIALS,
  ctx: ['#f7f4ee', '#c9c0b0'], neu: ['#ffffff', '#d5ccbd'], add: ['#ffffff', '#d5ccbd'], suite: ['#ffe6b3', '#e0a54e'], slab: ['#f8f6f1', '#d8d0c2'],
};

type B6 = readonly [number, number, number, number, number, number];
type In = { drop?: number; slide?: readonly [number, number]; grow?: B6; from?: string; d?: number; u?: number };
type Out = { lift?: number; slide?: readonly [number, number]; into?: B6; d: number; u: number };
/** One piece row: id, kind (box or gable, with the gable's ridge axis), box [x0, x1, y0, y1, z0, z1] in metres above the plinth, material, arrival. */
export type BuildPieceRow = { id: string; k: 'box' | 'gable'; b: B6; ax?: 'x' | 'y'; m: BuildMaterial; in?: In };
/** One option's sequence: the pieces it ends with and how the pieces of the option before leave. */
export type BuildSequenceRow = { pieces: readonly BuildPieceRow[]; out?: Readonly<Record<string, Out>> };

const box = (id: string, b: B6, m: BuildMaterial = 'neu', inn?: In): BuildPieceRow => (inn ? { id, k: 'box', b, m, in: inn } : { id, k: 'box', b, m });
const gab = (id: string, b: B6, ax: 'x' | 'y', m: BuildMaterial = 'neu', inn?: In): BuildPieceRow => (inn ? { id, k: 'gable', b, ax, m, in: inn } : { id, k: 'gable', b, ax, m });
const EXIST: readonly BuildPieceRow[] = [box('e1', [0.9, 6.7, 7, 18, 0, 3], 'ctx'), box('e2', [0.9, 6.7, 7, 18, 3, 6], 'ctx'), gab('eroof', [0.9, 6.7, 7, 18, 6, 8.4], 'y', 'ctx')];

/** The model's fixed context: the plinth, the two neighbours and the trees (DEMO:516-523). */
export const BUILD_PLINTH = [-6.8, 14.4, -6, 43] as const;
export const BUILD_NEIGHBOURS: readonly BuildPieceRow[] = [
  box('n1', [-6.7, -0.9, 6, 19, 0, 6.2], 'ctx'), gab('n1r', [-6.7, -0.9, 6, 19, 6.2, 8.6], 'y', 'ctx'),
  box('n2', [8.5, 14.3, 7, 20, 0, 6.8], 'ctx'), gab('n2r', [8.5, 14.3, 7, 20, 6.8, 9.0], 'y', 'ctx'),
  box('n3', [9.6, 13.4, 31.2, 36.6, 0, 2.6], 'ctx'),
];
export const BUILD_TREES = [[-3.8, -3.2, 2.5], [11.4, -3.2, 2.4], [-3.4, 31.5, 2.7], [11.9, 26.2, 2.1]] as const;

/** The nine rows: index 0 is the existing house; index n is option n (sampleScene.ts:322-365). */
export const BUILD_SEQUENCES: readonly BuildSequenceRow[] = [
  { pieces: EXIST },
  // 1 · Detached house: the old house lifts away; floors slide in and stack, the roof drops on
  { pieces: [box('f1', [0.9, 6.7, 6, 23, 0, 2.8], 'neu', { slide: [0, -12], d: 120, u: 700 }), box('f2', [0.9, 6.7, 6, 23, 2.8, 5.6], 'neu', { drop: 6, d: 420, u: 520 }),
    box('f3', [0.9, 6.7, 6, 23, 5.6, 8.4], 'neu', { drop: 6, d: 610, u: 520 }), gab('roofP', [0.9, 6.7, 6, 23, 8.4, 10.8], 'y', 'neu', { drop: 5, d: 820, u: 480 })],
    out: { eroof: { lift: 7, d: 0, u: 380 }, e2: { lift: 7, d: 80, u: 380 }, e1: { lift: 7, d: 160, u: 380 } } },
  // 2 · Detached house (flat roof): the pitched roof lifts away; a top storey grows up in its place and a flat lid drops on
  { pieces: [box('f1', [0.9, 6.7, 6, 23, 0, 2.8]), box('f2', [0.9, 6.7, 6, 23, 2.8, 5.6]), box('f3', [0.9, 6.7, 6, 23, 5.6, 8.4]),
    box('f4', [0.9, 6.7, 6, 23, 8.4, 10.2], 'neu', { grow: [0.9, 6.7, 6, 23, 8.4, 8.5], d: 320, u: 640 }), box('roofF2', [0.7, 6.9, 5.8, 23.2, 10.2, 10.6], 'neu', { drop: 5, d: 860, u: 440 })],
    out: { roofP: { lift: 6, d: 0, u: 340 } } },
  // 3 · Houseplex (4 units): the flat lid lifts; the floors shorten to a front block; a rear block grows; a new lid drops on
  { pieces: [box('f1', [0.9, 6.7, 6, 15.3, 0, 3.1], 'neu', { from: 'f1', d: 160, u: 640 }), box('f2', [0.9, 6.7, 6, 15.3, 3.1, 6.2], 'neu', { from: 'f2', d: 220, u: 640 }),
    box('f3', [0.9, 6.7, 6, 15.3, 6.2, 9.3], 'neu', { from: 'f3', d: 280, u: 640 }),
    box('b1', [0.9, 6.7, 15.7, 25.4, 0, 3.1], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 0, 3.1], d: 640, u: 620 }), box('b2', [0.9, 6.7, 15.7, 25.4, 3.1, 6.2], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 3.1, 6.2], d: 710, u: 620 }),
    box('b3', [0.9, 6.7, 15.7, 25.4, 6.2, 9.3], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 6.2, 9.3], d: 780, u: 620 }), box('roofF', [0.7, 6.9, 5.8, 25.6, 9.3, 9.8], 'neu', { drop: 5, d: 1080, u: 440 })],
    out: { roofF2: { lift: 6, d: 0, u: 340 }, f4: { lift: 6, d: 60, u: 340 } } },
  // 4 · House with a secondary suite: back to one house; the ground floor slides out and the amber suite slides in under it
  { pieces: [box('f2', [0.9, 6.7, 6, 23, 2.8, 5.6], 'neu', { from: 'f2', d: 260, u: 600 }), box('f3', [0.9, 6.7, 6, 23, 5.6, 8.4], 'neu', { from: 'f3', d: 300, u: 600 }),
    box('su', [0.9, 6.7, 6, 23, 0, 2.8], 'suite', { slide: [0, -14], d: 300, u: 640 }), gab('roofP', [0.9, 6.7, 6, 23, 8.4, 10.8], 'y', 'neu', { drop: 5, d: 1000, u: 460 })],
    out: { roofF: { lift: 6, d: 0, u: 340 }, b1: { into: [0.9, 6.7, 15.3, 15.4, 0, 3.1], d: 120, u: 460 }, b2: { into: [0.9, 6.7, 15.3, 15.4, 3.1, 6.2], d: 160, u: 460 }, b3: { into: [0.9, 6.7, 15.3, 15.4, 6.2, 9.3], d: 200, u: 460 },
      f1: { slide: [0, 15], d: 300, u: 420 } } },
  // 5 · Garden suite: the house settles back to the existing house; a small two-storey suite assembles in the rear yard
  { pieces: [box('e1', [0.9, 6.7, 7, 18, 0, 3], 'ctx', { from: 'su', d: 280, u: 620 }), box('e2', [0.9, 6.7, 7, 18, 3, 6], 'ctx', { from: 'f2', d: 280, u: 620 }),
    gab('eroof', [0.9, 6.7, 7, 18, 6, 8.4], 'y', 'ctx', { drop: 4, d: 760, u: 460 }),
    box('g1', [1.2, 6.4, 25.5, 32.5, 0, 2.9], 'neu', { slide: [0, 9], d: 400, u: 620 }), box('g2', [1.2, 6.4, 25.5, 32.5, 2.9, 5.6], 'neu', { drop: 5, d: 640, u: 480 }),
    gab('groof', [1.2, 6.4, 25.5, 32.5, 5.6, 7.3], 'x', 'neu', { drop: 4, d: 860, u: 440 })],
    out: { roofP: { lift: 6, d: 0, u: 340 }, f3: { lift: 7, d: 110, u: 360 } } },
  // 6 · Laneway suite: the garden suite glides back to the lane and lengthens; its pitched roof swaps for a flat one
  { pieces: [...EXIST, box('l1', [0.9, 6.7, 27.6, 36.4, 0, 3], 'neu', { from: 'g1', d: 260, u: 760 }), box('l2', [0.9, 6.7, 27.6, 36.4, 3, 5.9], 'neu', { from: 'g2', d: 320, u: 760 }),
    box('lroof', [0.8, 6.8, 27.5, 36.5, 5.9, 6.3], 'neu', { drop: 4, d: 1000, u: 420 })],
    out: { groof: { lift: 5, d: 0, u: 340 } } },
  // 7 · Renovation (addition): the suite lifts away; an addition extrudes from the back wall of the existing house
  { pieces: [...EXIST, box('a1', [1.2, 6.4, 18, 24, 0, 3], 'add', { grow: [1.2, 6.4, 17.9, 18, 0, 3], d: 300, u: 700 }), box('a2', [1.2, 6.4, 18, 24, 3, 5.7], 'add', { grow: [1.2, 6.4, 17.9, 18, 3, 5.7], d: 420, u: 700 }),
    box('aroof', [1.1, 6.5, 17.9, 24.1, 5.7, 6.1], 'add', { drop: 4, d: 900, u: 420 })],
    out: { lroof: { lift: 5, d: 0, u: 320 }, l2: { lift: 6, d: 80, u: 360 }, l1: { lift: 6, d: 160, u: 360 } } },
  // 8 · Houseplex (6 units): the addition and the existing house lift; a front block and a rear block of three floors assemble; a flat lid drops on
  { pieces: [box('f1', [0.9, 6.7, 6, 15.3, 0, 3.1], 'neu', { from: 'f1', d: 160, u: 640 }), box('f2', [0.9, 6.7, 6, 15.3, 3.1, 6.2], 'neu', { from: 'f2', d: 220, u: 640 }),
    box('f3', [0.9, 6.7, 6, 15.3, 6.2, 9.3], 'neu', { from: 'f3', d: 280, u: 640 }),
    box('b1', [0.9, 6.7, 16.1, 25.4, 0, 3.1], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 0, 3.1], d: 640, u: 620 }), box('b2', [0.9, 6.7, 16.1, 25.4, 3.1, 6.2], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 3.1, 6.2], d: 710, u: 620 }),
    box('b3', [0.9, 6.7, 16.1, 25.4, 6.2, 9.3], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 6.2, 9.3], d: 780, u: 620 }), box('roofF', [0.7, 6.9, 5.8, 25.6, 9.3, 9.8], 'neu', { drop: 5, d: 1080, u: 440 })],
    out: { aroof: { lift: 5, d: 0, u: 320 }, a2: { lift: 6, d: 60, u: 340 }, a1: { lift: 6, d: 120, u: 340 }, eroof: { lift: 6, d: 0, u: 340 }, e2: { lift: 7, d: 80, u: 360 }, e1: { lift: 7, d: 160, u: 360 } } },
];

/** The report mark on the cover (DEMO:286, the bpr-mark drawing), as data: a 32 by 32 view box and its paths, drawn as the demo draws them. */
export const BUILD_BPR_MARK = {
  viewBox: '0 0 32 32',
  rect: { x: 0.25, y: 0.25, w: 31.5, h: 31.5, rx: 7, fill: '#ffffff', stroke: '#e9e3d8', strokeWidth: 0.5 },
  paths: [
    { d: 'M3 21.5L16 29V30.7L3 23.2Z', fill: '#e6dfd2' },
    { d: 'M16 29L29 21.5V23.2L16 30.7Z', fill: '#d8d0c2' },
    { d: 'M3 21.5L16 14L29 21.5L16 29Z', fill: '#f8f6f1' },
    { d: 'M6.2 21.5L16 15.84L25.8 21.5L16 27.16Z', fill: '#f59e0b', fillOpacity: 0.22, stroke: '#d98a00', strokeWidth: 0.8 },
    { d: 'M16 25.6L22.93 21.6L27.2 22.4L20.4 26.4Z', fill: '#46321e', fillOpacity: 0.16 },
    { d: 'M9.94 22.1L16 25.6V18.6L12.97 12.35L9.94 15.1Z', fill: '#ffffff' },
    { d: 'M16 25.6L22.93 21.6V14.6L16 18.6Z', fill: '#ddd4c6' },
    { d: 'M12.97 12.35L19.9 8.35L22.93 14.6L16 18.6Z', fill: '#efe8dc' },
    { d: 'M9.94 22.1L16 25.6L22.93 21.6V14.6L19.9 8.35L12.97 12.35L9.94 15.1Z M16 25.6V18.6L12.97 12.35 M16 18.6L22.93 14.6', fill: 'none', stroke: '#8a8172', strokeOpacity: 0.55, strokeWidth: 0.55 },
  ],
} as const;

/** task-492 C1 (MF-111): the stage's own drawing motion, the approved demo's constants the timing table does not hold (DEMO:807-913 as the playing
 *  mock draws them; ~/Buildo-scratch/lanes-20261203/mock-animation, a reference, never copied). Lengths are ms; shifts are points; the rest are
 *  shares or scales. Held here so mobile/src/lib/buildFrame.ts types no number of its own (tunables are data). */
export const BUILD_STAGE = {
  label: { swapAt: 180, swapOut: 160, swapIn: 300, outShift: 8, inShift: 10, firstShift: 12, foldShift: 8 },
  city: { sink: 26, fadeTail: 450 },
  model: { appear: 400, fadeFrom: 0.9 },
  bylaw: { enterShift: 26, exitShift: 14, scaleFrom: 0.97, rowH: 26, rollPow: 3.2, tickFrom: 0.5, tickBack: 1.4 },
  cover: { cardShift: 30, cardScaleFrom: 0.96, headShift: 8, dealShift: 20, dealScaleFrom: 0.85, captionShift: 4, captionFrom: 0.2, wordmark: 0.88, wordmarkOut: 300 },
} as const;
