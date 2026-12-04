// SPEC LINK: docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 ("Animation / gesture": animation timing and motion stay on the
//            client), docs/specs/03-mobile/99_mobile_state_architecture.md (animation is one of the five client-side things)
//
// task-481 A2 (MF-109; RR-0609, MD:3128 "yes 8 options - the master will be the phone version."): the loading animation's data, held once. The
// timing table is the approved Processing demo's own (small-pages-v8/what-we-checked-demo.html:303) with each option's turn at 3,450 ms; the eight
// build sequences are the web port's rows (src/components/surfaces/web/sampleScene.ts specsAll, in the operator's order, RR-0518 MD:2687, both
// houseplexes, RR-0518 MD:2689); the turntable stops fall option after option (RR-0667 item 4, MD:3418 "4. yes"). Every value here is illustrative
// motion and drawing: no figure about a lot. The engine (mobile/src/lib/buildScene.ts) types no number of this table. After task-481 A2 this file is
// the master of the timing table and the eight sequences (F22); the marks 34,600 / 35,850 / 38,770 ms are derived from it, never typed.
// task-499 D (MF-114; PLAN-499-v4 section 3, the approved Mock 10, RR-0757; a reference, never copied, fe.48): the rows of the mock's table, final
// values written in (each arrival delay doubled, never a leaving one): the pieces P1, P2, D1-D5, G1-G6; the camera C1, C4-C7 (the operator's
// angles and scales, RR-0726, RR-0728 (4), RR-0739; the plate held still; one move per option and a 400 ms hold, RR-0730, RR-0732 3); the lot
// tint fade P5; the soft shadows P4 and the rim P6; the depth sort Z1; the counter's sample rows (RR-0728 counter (a), RR-0601 to RR-0603).

/** The story's timing, in ms from the start (DEMO:303; options.each 3,450). Lengths are ms; height is metres; the shares are 0-1. */
export const BUILD_TIMING = {
  approach: { end: 4300, slowAtStreet: 0.55 },
  blockGlow: { in: 450, out: 2300, fade: 450 },
  // P5: the tint eases from full to fadeTo over fadeDur, starting fadeLead before the first option
  lotTint: { in: 1900, fade: 550, fadeTo: 0.22, fadeLead: 200, fadeDur: 900 },
  reframe: { start: 4500, dur: 900 },
  cityOut: { start: 3900, dur: 600 },
  lift: { start: 4150, dur: 900, height: 4.6 },
  facts: [[0, 850], [1050, 550], [1800, 550], [2550, 550], [3300, 550], [5200, 450], [5750, 450], [6300, 450], [7500, 450], [8200, 900]] as ReadonlyArray<readonly [number, number]>,
  factIn: 320, factPop: 280, count: 420, factScroll: 340,
  bylaw: { in: 4900, inDur: 420, roll: 5000, rollDur: 900, check: 5900, checkStep: 60, checkDur: 240, out: 6720, outDur: 260 },
  // task-499 C7: the turn, its delay, the drift and the frame move are retired (one smootherstep move per option, BUILD_CAMERA.holdMs)
  options: { start: 7000, each: 3450, reframeDur: 800, reframeLead: 170, labelOut: 200, labelIn: 380, countFrom: 200, countDur: 1250, countStart: 0.5 },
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
  retimeDrop: { drop: 6, d: 240, step: 380, u: 520 },
} as const;

/** The counter under each option (RR-0580, MD:2997: "it starts moving up slowly and keeps going until the number arrives like a roller on a pinball
 *  machine and it may need to rool back down"): risePerSec is the roll in sq ft a second; peakShare is the share of the turn's build (to its last
 *  piece) after which the roll eases to the target, up or back down. Illustrative motion only: the resting frame draws the server's text (Phase B). */
export const BUILD_ROLLER = {
  risePerSec: 480, peakShare: 0.75,
  /* task-499 R2 (RR-0728 counter (a)): an option's sample size, from its own blocks: a stack's wall height over sampleStoreyM gives its storeys;
     m2 to sq ft by sampleSqftPerM2 (the setting parcels_sqm_to_sqft, pinned by BC6; a dated FE-44 note in Spec 135). Illustrative only. */
  sampleStoreyM: 3.0, sampleSqftPerM2: 10.7639,
} as const;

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

/** The turntable stop of each option, in degrees (index = option n - 1): the operator's angles (RR-0726, MD:3741; Option 8 at 100, RR-0728 (3)).
 *  The turn goes both ways (RR-0714 (3)); the RR-0667 item 4 rule that the stops only fall is retired. */
export const BUILD_STOPS = [116, 130, 90, 70, 40, 10, 0, 100] as const;
/** The city's angle before the first option turns (DEMO:333). */
export const BUILD_THETA_CITY = 128;
/** Each option's cover picture angle (sampleScene.ts ISO_TH; shared/iso-model.mjs). */
export const BUILD_THUMB_ANGLES = [116, 108, 100, 92, 80, 70, 96, 100] as const;

/** The camera (DEMO:703): the city and lot framings (target point in metres, scale). task-499 C4-C7: from the options on, the camera target is
 *  the plate's centre, held at one point of the stage (x the centre line, y pinY of stageH points from the top); each option makes one move of
 *  (options.each - holdMs) ms, angle and scale together, from the last option's rest (stop, restScale) to its own, then holds for holdMs. */
export const BUILD_CAMERA = {
  city: { T: [-30, -150, 0] as const, s: 0.5 },
  lot: { T: [3.8, 21, 2] as const, s: 4.6 },
  turntableRadius: 20,
  fy: { start: 0.5, card: 0.3 },
  stops: BUILD_STOPS,
  restScales: [6.5, 9, 6.7, 5.5, 4.7, 6.6, 8, 6.7] as const,
  pinY: 0.672, stageH: 424, holdMs: 400,
} as const;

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
// D1: every front wall on one line, y 6.0 (the existing house and n2 moved from 7.0)
const EXIST: readonly BuildPieceRow[] = [box('e1', [0.9, 6.7, 6, 17, 0, 3], 'ctx'), box('e2', [0.9, 6.7, 6, 17, 3, 6], 'ctx'), gab('eroof', [0.9, 6.7, 6, 17, 6, 8.4], 'y', 'ctx')];
// D3: the house of Options 5 and 6, part of the build, slightly larger than the neighbours
const HOUSE: readonly BuildPieceRow[] = [box('h1', [0.9, 6.7, 6, 20, 0, 3.5]), box('h2', [0.9, 6.7, 6, 20, 3.5, 7.0]), gab('hroof', [0.9, 6.7, 6, 20, 7.0, 9.4], 'y')];

/** The model's fixed context: the plinth, the two neighbours and the trees (DEMO:516-523). */
export const BUILD_PLINTH = [-6.8, 14.4, -6, 43] as const;
export const BUILD_NEIGHBOURS: readonly BuildPieceRow[] = [
  box('n1', [-6.7, -0.9, 6, 19, 0, 6.2], 'ctx'), gab('n1r', [-6.7, -0.9, 6, 19, 6.2, 8.6], 'y', 'ctx'),
  box('n2', [8.5, 14.3, 6, 19, 0, 6.8], 'ctx'), gab('n2r', [8.5, 14.3, 6, 19, 6.8, 9.0], 'y', 'ctx'),
  box('n3', [9.6, 13.4, 31.2, 36.6, 0, 2.6], 'ctx'),
];
export const BUILD_TREES = [[-3.8, -3.2, 2.5], [11.4, -3.2, 2.4], [-3.4, 31.5, 2.7], [11.9, 26.2, 2.1]] as const;

/** The nine rows: index 0 is the existing house; index n is option n (sampleScene.ts:322-365). */
export const BUILD_SEQUENCES: readonly BuildSequenceRow[] = [
  { pieces: EXIST },
  // 1 · Detached house (P1): the old house lifts away; floors slide in and stack, the roof drops on
  { pieces: [box('f1', [0.9, 6.7, 6, 23, 0, 2.8], 'neu', { slide: [0, -12], d: 240, u: 700 }), box('f2', [0.9, 6.7, 6, 23, 2.8, 5.6], 'neu', { drop: 6, d: 840, u: 520 }),
    box('f3', [0.9, 6.7, 6, 23, 5.6, 8.4], 'neu', { drop: 6, d: 1220, u: 520 }), gab('roofP', [0.9, 6.7, 6, 23, 8.4, 10.8], 'y', 'neu', { drop: 5, d: 1640, u: 480 })],
    out: { eroof: { lift: 7, d: 0, u: 380 }, e2: { lift: 7, d: 80, u: 380 }, e1: { lift: 7, d: 160, u: 380 } } },
  // 2 · Detached house (flat roof) (P2): the roof and the two upper floors lift away; the floors drop back, a top storey grows, a flat lid drops on
  { pieces: [box('f1', [0.9, 6.7, 6, 23, 0, 2.8]), box('f2', [0.9, 6.7, 6, 23, 2.8, 5.6], 'neu', { drop: 6, d: 600, u: 520 }),
    box('f3', [0.9, 6.7, 6, 23, 5.6, 8.4], 'neu', { drop: 6, d: 960, u: 520 }), box('f4', [0.9, 6.7, 6, 23, 8.4, 10.2], 'neu', { grow: [0.9, 6.7, 6, 23, 8.4, 8.5], d: 1360, u: 600 }),
    box('roofF2', [0.7, 6.9, 5.8, 23.2, 10.2, 10.6], 'neu', { drop: 5, d: 1800, u: 440 })],
    out: { roofP: { lift: 6, d: 0, u: 340 }, f3: { lift: 7, d: 60, u: 340 }, f2: { lift: 7, d: 120, u: 340 } } },
  // 3 · Houseplex (4 units) (D2+G3): four storey blocks 6.7 m (RR-0739); the front pair shortens and rises in step, the rear pair grows in step, a lid drops on
  { pieces: [box('f1', [0.9, 6.7, 6, 14.6, 0, 3.1], 'neu', { from: 'f1', d: 400, u: 640 }), box('f2', [0.9, 6.7, 6, 14.6, 3.1, 6.2], 'neu', { from: 'f2', d: 400, u: 640 }),
    box('b1', [0.9, 6.7, 15, 24, 0, 3.1], 'neu', { grow: [0.9, 6.7, 14.6, 14.65, 0, 3.1], d: 1280, u: 620 }),
    box('b2', [0.9, 6.7, 15, 24, 3.1, 6.2], 'neu', { grow: [0.9, 6.7, 14.6, 14.65, 3.1, 6.2], d: 1280, u: 620 }),
    box('roofF', [0.7, 6.9, 5.8, 24.2, 6.2, 6.7], 'neu', { drop: 5, d: 2160, u: 440 })],
    out: { roofF2: { lift: 6, d: 0, u: 340 }, f4: { lift: 6, d: 40, u: 340 }, f3: { lift: 6, d: 80, u: 340 } } },
  // 4 · House with a secondary suite (G1): the rear pair closes into the wall in step; the front pair rises to the upper floors; the amber suite slides in under them
  { pieces: [box('f2', [0.9, 6.7, 6, 23, 2.8, 5.6], 'neu', { from: 'f1', d: 500, u: 600 }), box('f3', [0.9, 6.7, 6, 23, 5.6, 8.4], 'neu', { from: 'f2', d: 500, u: 600 }),
    box('su', [0.9, 6.7, 6, 23, 0, 2.8], 'suite', { slide: [0, -14], d: 1100, u: 640 }), gab('roofP', [0.9, 6.7, 6, 23, 8.4, 10.8], 'y', 'neu', { drop: 5, d: 2000, u: 460 })],
    out: { roofF: { lift: 6, d: 0, u: 340 }, b1: { into: [0.9, 6.7, 14.6, 14.65, 0, 3.1], d: 0, u: 460 }, b2: { into: [0.9, 6.7, 14.6, 14.65, 3.1, 6.2], d: 0, u: 460 } } },
  // 5 · Garden suite + house (D3+G2+G5): the house settles into the built house; the suite grows storey by storey from the ground
  { pieces: [box('h1', [0.9, 6.7, 6, 20, 0, 3.5], 'neu', { from: 'su', d: 560, u: 620 }), box('h2', [0.9, 6.7, 6, 20, 3.5, 7.0], 'neu', { from: 'f2', d: 560, u: 620 }),
    gab('hroof', [0.9, 6.7, 6, 20, 7.0, 9.4], 'y', 'neu', { from: 'roofP', d: 560, u: 620 }),
    box('g1', [1.2, 6.4, 26, 32.5, 0, 2.7], 'neu', { grow: [1.2, 6.4, 26, 32.5, 0, 0.05], d: 800, u: 560 }),
    box('g2', [1.2, 6.4, 26, 32.5, 2.7, 4.9], 'neu', { grow: [1.2, 6.4, 26, 32.5, 2.7, 2.75], d: 1360, u: 400 }),
    gab('groof', [1.2, 6.4, 26, 32.5, 4.9, 6.1], 'x', 'neu', { grow: [1.2, 6.4, 26, 32.5, 4.9, 4.95], d: 1760, u: 400 })],
    out: { f3: { into: [0.9, 6.7, 6, 20, 7.0, 7.0], d: 560, u: 620 } } },
  // 6 · Laneway suite + house (D4+G6): the same house kept; the suite moves to the lane in step and lengthens; its flat roof grows on
  { pieces: [...HOUSE, box('l1', [0.9, 6.7, 27.6, 36.4, 0, 3], 'neu', { from: 'g1', d: 520, u: 760 }), box('l2', [0.9, 6.7, 27.6, 36.4, 3, 5.9], 'neu', { from: 'g2', d: 520, u: 760 }),
    box('lroof', [0.8, 6.8, 27.5, 36.5, 5.9, 6.3], 'neu', { grow: [0.8, 6.8, 27.5, 36.5, 5.9, 5.95], d: 2000, u: 420 })],
    out: { groof: { lift: 5, d: 0, u: 340 } } },
  // 7 · Renovation (D5): the house settles back to the existing house; an addition grows out of its back wall face (y 17)
  { pieces: [box('e1', [0.9, 6.7, 6, 17, 0, 3], 'ctx', { from: 'h1', d: 0, u: 600 }), box('e2', [0.9, 6.7, 6, 17, 3, 6], 'ctx', { from: 'h2', d: 0, u: 600 }),
    gab('eroof', [0.9, 6.7, 6, 17, 6, 8.4], 'y', 'ctx', { from: 'hroof', d: 0, u: 600 }),
    box('a1', [1.2, 6.4, 17, 23, 0, 3], 'add', { grow: [1.2, 6.4, 17, 17.05, 0, 3], d: 600, u: 700 }), box('a2', [1.2, 6.4, 17, 23, 3, 5.7], 'add', { grow: [1.2, 6.4, 17, 17.05, 3, 5.7], d: 840, u: 700 }),
    box('aroof', [1.1, 6.5, 17, 23.1, 5.7, 6.1], 'add', { drop: 4, d: 1800, u: 420 })],
    out: { lroof: { lift: 5, d: 0, u: 320 }, l2: { lift: 6, d: 80, u: 360 }, l1: { lift: 6, d: 160, u: 360 } } },
  // 8 · Houseplex (6 units) (P1): the addition and the existing house lift; a front block and a rear block of three floors assemble; a flat lid drops on
  { pieces: [box('f1', [0.9, 6.7, 6, 15.3, 0, 3.1], 'neu', { from: 'f1', d: 320, u: 640 }), box('f2', [0.9, 6.7, 6, 15.3, 3.1, 6.2], 'neu', { from: 'f2', d: 440, u: 640 }),
    box('f3', [0.9, 6.7, 6, 15.3, 6.2, 9.3], 'neu', { from: 'f3', d: 560, u: 640 }),
    box('b1', [0.9, 6.7, 16.1, 25.4, 0, 3.1], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 0, 3.1], d: 1280, u: 620 }), box('b2', [0.9, 6.7, 16.1, 25.4, 3.1, 6.2], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 3.1, 6.2], d: 1420, u: 620 }),
    box('b3', [0.9, 6.7, 16.1, 25.4, 6.2, 9.3], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 6.2, 9.3], d: 1560, u: 620 }), box('roofF', [0.7, 6.9, 5.8, 25.6, 9.3, 9.8], 'neu', { drop: 5, d: 2160, u: 440 })],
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
  /* task-499 P4: the soft shadows (DEMO:279-280): softer blurs the turntable's shadow, soft the pieces' shadows (not the cover pictures) */
  blur: { soft: 0.45, softer: 2.2, box: [-0.3, 1.6] as const },
  /* task-499 P6: the turntable's rim mark, an arc at r metres from the plate centre through the angles (degrees), stroke and width in points */
  rim: { r: 18.5, angles: [-30, -24, -18] as const, stroke: '#b9ae9b', width: 1.6 },
  /* task-499 Z1: the depth sort's footprint tolerance in metres */
  sort: { eps: 0.05 },
  cover: { cardShift: 30, cardScaleFrom: 0.96, headShift: 8, dealShift: 20, dealScaleFrom: 0.85, captionShift: 4, captionFrom: 0.2, wordmark: 0.88, wordmarkOut: 300 },
} as const;
