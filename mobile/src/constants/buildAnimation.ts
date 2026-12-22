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
// task-499 F (MF-114; PLAN-499-v4 sections 3 and 4 F): the list's end and beat (F3: the last tick at 35,000 ms, the build's last frame held from
// 34,280 to 35,300 ms, RR-0750 (2)); the alert, roll, list window and stage growth rows; the fixed check list (BUILD_LIST, RR-0770); the by-law
// card's header and pairs as data (the server story member left the card, SW-NAMES-ROUTE built arm); the Lot Intelligence house icon (I1, I2).
// The roll-back is retired (RR-0769 (6)): the counter's free rise and peak share leave BUILD_ROLLER.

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
  // task-499 F3: the list's last tick (RR-0750 (2) "List ends at 35s") and the beat after it before the list window starts to leave
  list: { end: 35000, beat: 300 },
} as const;

/** The piece motions the sequences leave unsaid (sampleScene.ts piecesAt): a leaving piece lifts; an arriving piece morphs; a morph whose source is
 *  not on the plinth is re-timed as a drop, one after another. Lengths are ms; lift and drop are metres. */
export const BUILD_PIECE_MOTION = {
  outDefault: { lift: 6, d: 0, u: 360 },
  inDefault: { d: 0, u: 600 },
  retimeDrop: { drop: 6, d: 240, step: 380, u: 520 },
} as const;

/** The counter under each option (task-499 R1, the approved Mock 10, RR-0757): it rises from BUILD_STAGE.roll.lead after the option's name to its
 *  target by a quartic ease-out, never above it, and lands with the last block (RR-0728 (4)(b) (c)); there is no roll-back (RR-0769 (6) "retirn the
 *  roll back", retiring RR-0580's). Illustrative motion only: the resting frame draws the server's text. */
export const BUILD_ROLLER = {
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

/** task-499 I1/I2: the cover's Lot Intelligence house icon (RR-0728 "the icon on the final screen needs to be updated to the lot intelligence icon";
 *  RR-0769 (4) keeps it on the cover), the shape of src/components/surfaces/web/staticIcons.tsx:18 (the house) in the landing lockup's amber stroke
 *  (~/Buildo-scratch/mcfrontend/landing-v11/src.html:417, a reference, never copied): a 28 by 28 view box, the rounded square and the house path. */
export const BUILD_LI_MARK = {
  viewBox: '0 0 28 28',
  rect: { x: 1, y: 1, w: 26, h: 26, rx: 6 },
  d: 'M7 20V12l7-5 7 5v8',
  stroke: '#b45309', strokeWidth: 2,
} as const;

/** task-499 F5 (the by-law card, PLAN-499-v4 section 3): its header, as data (the card names the city by-law, never a lot figure). */
export const BUILD_CARD_HEADER = { name: 'Zoning By-law 569-2013', place: 'Toronto' } as const;
type CardPair = { readonly id: string; readonly title: string };
const cp = (id: string, title: string): CardPair => ({ id, title });
/** task-499 (SW-NAMES-ROUTE built arm): the card's fourteen roll lines and four settled lines (DEMO:320-322), held on the phone and pinned equal to
 *  src/lib/parcels/build-card.ts by BC7, so the card needs no server member. Article ids and titles only, the same for every lot. */
export const BUILD_CARD_PAIRS: { readonly roll: readonly CardPair[]; readonly settled: readonly CardPair[] } = {
  roll: [cp('10.20.30.10', 'Lot Area'), cp('150.8.60.20', 'Setbacks'), cp('10.20.40.20', 'Building Length'), cp('150.7.60.40', 'Height'),
    cp('10.20.30.20', 'Lot Frontage'), cp('150.7.60.50', 'Floor Area'), cp('150.8.60.50', 'Floor Area'), cp('150.8.60.40', 'Height'),
    cp('150.7.60.70', 'Lot Coverage'), cp('10.20.40.40', 'Floor Area'), cp('150.8.60.70', 'Lot Coverage'), cp('150.7.60.20', 'Setbacks'),
    cp('10.20.30.40', 'Lot Coverage'), cp('10.20.40.20', 'Building Length')],
  settled: [cp('10.20.40.10', 'Height'), cp('10.20.40.70', 'Setbacks'), cp('10.20.30.40', 'Lot Coverage'), cp('10.20.40.30', 'Building Depth')],
};

/** task-499 F2 (RR-0770 "The checklist on the animation no longer pulls any live infromation or search specific"; RR-0769 (8) "keep the ones in the
 *  artifact - the order seemed fine"): section one of the check list, the same ten rows for every lot, in the artifact's order, each with its
 *  illustrative counts (RR-0601 to RR-0603; the mock's STEPS, template.html:341, with done9's 8 house types, :672-673, a reference never copied).
 *  The words are content (build.list.*); n fills {n} (counted up as the row ticks) and t fills {t}. The four lines with no count (ravine, heritage,
 *  decisions, lotArea) are a plain tick and their label (RR-0757 (1)). */
export type BuildListRow = { key: string; n?: number; t?: number };
export const BUILD_LIST: readonly BuildListRow[] = [
  { key: 'lots', n: 496536 }, { key: 'regulations', n: 4356 }, { key: 'buildings', n: 427077 }, { key: 'builds', n: 194110 }, { key: 'mapAreas', n: 27759 },
  { key: 'ravine' }, { key: 'heritage' }, { key: 'decisions' }, { key: 'lotArea' }, { key: 'limits', n: 196, t: BUILD_OPTION_KEYS.length },
];

/** task-492 C1 (MF-111): the stage's own drawing motion, the approved demo's constants the timing table does not hold (DEMO:807-913 as the playing
 *  mock draws them; ~/Buildo-scratch/lanes-20261203/mock-animation, a reference, never copied). Lengths are ms; shifts are points; the rest are
 *  shares or scales. Held here so mobile/src/lib/buildFrame.ts types no number of its own (tunables are data). */
export const BUILD_STAGE = {
  /* task-550 (MF-137; Mock 10 small-pages-v9/loading.html :125 .lab-t -webkit-line-clamp 2): the bubble title shows titleLines lines at most */
  label: { swapAt: 180, swapOut: 160, swapIn: 300, outShift: 8, inShift: 10, firstShift: 12, foldShift: 8, titleLines: 2 },
  city: { sink: 26, fadeTail: 450 },
  model: { appear: 400, fadeFrom: 0.9 },
  bylaw: { enterShift: 26, exitShift: 14, scaleFrom: 0.97, rowH: 26, rollPow: 3.2, tickFrom: 0.5, tickBack: 1.4 },
  /* task-499 P4: the soft shadows (DEMO:279-280): softer blurs the turntable's shadow, soft the pieces' shadows (not the cover pictures) */
  blur: { soft: 0.45, softer: 2.2, box: [-0.3, 1.6] as const },
  /* task-499 P6: the turntable's rim mark, an arc at r metres from the plate centre through the angles (degrees), stroke and width in points */
  rim: { r: 18.5, angles: [-30, -24, -18] as const, stroke: '#b9ae9b', width: 1.6 },
  /* task-499 lines (RR-0787, RR-0789; Mock 10 loading-animation-mock-v10.html:116, vector-effect non-scaling-stroke on every stage path): the
     screen widths in points the paths keep whatever the camera scale (the mock's own widths): block edges, the lot outline (lotIso on the cover
     pictures), the block outline during the approach, the tree trunks and the city lines; the rim's width is rim.width. The disc edge and the
     tree crowns are not paths in the mock and keep their model-unit widths (they scale). */
  lines: { edge: 0.7, lot: 1.5, lotIso: 1.3, glow: 1.5, trunk: 1.2, city: 0.5 },
  /* task-499 Z1: the depth sort's footprint tolerance in metres */
  sort: { eps: 0.05 },
  /* task-499 A1/A2 (RR-0726, RR-0750 (1), RR-0756 (3)): the Achieved alert pulses every period ms down to low, roomPulses times when the label stays
     long enough, else one fewer; the Max Build line follows the name by roll.lead ms, rising shift points (the mock's labM motion) */
  alert: { period: 400, low: 0.35, roomPulses: 3, shift: 6 },
  /* task-499 R1: the roll starts lead ms after the option's name */
  roll: { lead: 120 },
  /* task-499 F2-F4: the list window under the stage (the mock's ROW_H 28, DEMO:791; 6 rows shown; window 186 pt, rows clipped at 168; the indented
     row 26 pt); a row fades in over factIn rising inShift points, its tick pops from iconFrom; a row that goes is gone goneLead ms before its
     section ends; a row sliding under the window's top fades over underFade points */
  listWin: { rows: 6, rowH: 28, height: 186, clip: 168, sub: 26, inShift: 6, iconFrom: 0.4, goneLead: 120, underFade: 8,
    /* task-550 (MF-137; Mock 10 small-pages-v9/loading.html :46 .pmain gap 16, :8683 pslot - 4 - 16 - END_H; :167, :303): the window's gap under the
       stage (BUILD_STAGE_LAYOUT.listWin mt-[16px]), which roomOf takes off the slot; the rows take the 13 pt twins at a root of narrowAt points or less */
    gap: 16, narrowAt: 380 },
  /* task-499 F (DEMO:807-813): the stage grows over the list window as the fold starts */
  stageGrow: { dur: 600 },
  /* task-510 (MF-133; PLAN-510-v3b section B; Mock 10 loading-animation-mock-v10.html:8672 END_H = 120, typed there from its end area): the end area
     under the stage in points, typed from its classes (reportPage.ts checkEnd pt-[10px] pb-[12px] and the hairline, checkReady 22, gap 6, open 48,
     checkDates 14 and its gap): roomOf takes it off the measured slot. The bar above the stage is measured, never typed. */
  endH: 118,
  cover: { cardShift: 30, cardScaleFrom: 0.96, headShift: 8, dealShift: 20, dealScaleFrom: 0.85, captionShift: 4, captionFrom: 0.2, wordmark: 0.88, wordmarkOut: 300,
    /* task-499 F23 (the mock's fold, template.html:880-891): the live model shrinks into option 8's picture; its picture shows from showFrom of the
       flip; its caption comes in over caption ms after the flip. task-510 (PLAN-510-v3b section C; prior value x 0.75, y 0.8, scale 0.4, shares of
       the stage): the picture's place is derived from the page cover's classes (coverPlaceOf): option 8 is the right item of the last row, right
       points from the cover's right edge (cover px-[14px]), its row's top item points above the cover's bottom padding bottom (cover pb-[16px]); item
       is the glance item's height (picture 56, label 16, title min-h 32, max 17, value 18 and four 2 pt gaps) */
    /* task-550 (MF-137; Mock 10 :91 three equal columns, gaps 12 and 8, :93 item gap 4 and pb 4, :98 text group gap 1 and pt 2; prior: right 14, item
       147, option 8 at the right end of a justify-between row): option 8 is the middle item (col, 0-based) of the last row of the left-aligned grid,
       left points from the cover's left edge (cover px-[14px]) and gapX between columns (loadGrid gap-x-[8px]); item is the loading item's height
       (picture 56, gap 4, text group pt 2 + label 16 + title min-h 32 + max 17 + value 18 + three 1 pt gaps, pb 4) */
    live: { showFrom: 0.88, caption: 160, left: 14, col: 1, gapX: 8, bottom: 16, item: 152 },
    /* task-499 lines: the cover picture's points per unit, for its line widths. task-510 (prior value pad 28, share 0.485, inset 14, the 2-across
       cell): the page glance item is share of the cover's inner width (cover px-[14px] both sides: pad; REPORT_PAGE_LAYOUT.glanceItem w-[31.5%]) and
       its picture is h points high (BUILD_STAGE_LAYOUT.cellThumb h-[56px]); the picture is drawn whole in that box */
    thumb: { pad: 28, share: 0.315, h: 56 },
    /* task-510: the fit keeps fitPad points of the stage free (Small Pages :874, (H - 20) / cover); Reduce Motion's stage is the cover plus stillPad
       (Small Pages :813, Mock 10 :8682). task-550 (MF-137; RR-1102; Mock 10 :111 --cw 340, :350-358, :8769-8784; prior: column { max: 430, pad: 32 },
       the page column): the loading cover is cw points wide (at most the stage); its title is titlePt on screen (laid out at titlePt / fit, line
       titleLine of its size) by at most fitPasses re-measures; the Lot Intelligence mark sits inline before the title at markEm of the title size, a gap
       of markGap and a drop of markDrop (em); the card is moved so its title line (titleIn points into the card: pt 18, wordmark 20, gap 8, head mt 4)
       meets the bubble title's line (titleAt points into the stage: label top 14, bubble pt 12, option line 16, gap 1), its drawn top never above minTop */
    fitPad: 20, stillPad: 24, cw: 340, titlePt: 18, titleLine: 1.08, markEm: 1, markGap: 0.3, markDrop: 0.16, fitPasses: 4, titleIn: 50, titleAt: 43, minTop: 4 },
} as const;

// ===== ENGINE NUMBERS (task-562 C1; MF-150; PLAN-562-v4 section 3.2; RR-1278, RR-1281, RR-1289) =====
// The tables of the approved phone report mock's engine core (v29-engine.js :57-135, :210-399, :838, :927, :945, :1051-1059; the motion grow and PV of
// v29-settings.js :15 and v29-motion.js :19), named with their sha256 in engine-port-record.json. Typed constants, never page settings; the old tables
// above stay byte-identical for the old engine (task-563 deletes them). BUILD_CITY and BUILD_MATERIALS equal the mock's and are reused by reference.
// The sequences are the mock's rows after its own re-timings, before the pace, the renovation splice and the rows hook, for the garden at the back.
export type EngineIn = {
  d?: number; u?: number; from?: string; drop?: number; slide?: number[]; grow?: number[]; into?: number[]; lift?: number; was?: string; order?: number;
};
export type EnginePiece = {
  id: string; k: string; b: number[]; m?: string; ax?: string; in?: EngineIn; face?: string; roof?: boolean; grp?: boolean;
};
export type EngineRow = { pieces: EnginePiece[]; out?: Record<string, EngineIn> };
type DeepReadonly<T> = T extends (infer U)[] ? readonly DeepReadonly<U>[] : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T;
const ENGINE_RAW = {
  BUILD_TIMING: {approach: {end: 4300, slowAtStreet: 0.55}, blockGlow: {in: 450, out: 2300, fade: 450}, lotTint: {in: 1900, fade: 550},
    reframe: {start: 4500, dur: 900}, cityOut: {start: 3900, dur: 600}, lift: {start: 4150, dur: 900, height: 4.6}, facts: [[0, 850], [1050, 550],
    [1800, 550], [2550, 550], [3300, 550], [5200, 450], [5750, 450], [6300, 450], [7500, 450], [8200, 900]],
    factIn: 320, factPop: 280, count: 420, factScroll: 340, bylaw: {in: 4900, inDur: 420, roll: 5000, rollDur: 900, check: 5900, checkStep: 60, checkDur: 240, out: 6720, outDur: 260},
    options: {start: 7000, each: 3450, turn: 1100, turnDelay: 300, drift: 0.45, reframeDur: 800, reframeLead: 170, labelOut: 200, labelIn: 380, countFrom: 200, countDur: 1250, countStart: 0.5, frameDur: 900, driftTail: 700},
    fold: {clear: 320, card: 60, cardDur: 560, head: 300, headDur: 360, flip: 120, flipDur: 640, discOut: 60, discDur: 360, deal: 480, dealStep: 60, dealDur: 520, labelOut: 220},
    readyAfterFold: 1250, readyMove: 420, readyIn: 320, hold: 2500, sheet: 560},
  BUILD_PIECE_MOTION: {outDefault: {lift: 6, d: 0, u: 360}, inDefault: {d: 0, u: 600}, retimeDrop: {drop: 6, d: 120, step: 190, u: 520}},
  BUILD_ROLLER: {risePerSec: 480, peakShare: 0.75},
  BUILD_OPTION_KEYS: ['detached_pitched', 'detached_flat', 'houseplex_4', 'secondary_suite', 'garden_suite', 'laneway_suite', 'renovation', 'houseplex_6'],
  BUILD_STOPS: [118, 108, 100, 92, 80, 68, 56, 44],
  BUILD_THETA_CITY: 128,
  BUILD_THUMB_ANGLES: [116, 108, 100, 92, 80, 70, 96, 100],
  BUILD_CAMERA: {city: {T: [-30, -150, 0], s: 0.5}, lot: {T: [3.8, 21, 2], s: 4.6}, opts: {s: 7.5},
    turntableRadius: 20, sideGutter: 28, discGutter: 16, heightShare: 0.72, fy: {start: 0.5, card: 0.3, options: 0.54},
    houseCap: 1, accessoryCap: 0.85, accessoryFy: 0.04},
  BUILD_ACCESSORY_OPTIONS: [5, 6],
  BUILD_CITY,
  BUILD_MATERIALS,
  /* the cover pictures' five own pairs; the rest of the table is BUILD_MATERIALS (v29-engine.js :210-213) */
  BUILD_ISO_MATERIALS: {ctx: ['#f7f4ee', '#c9c0b0'], neu: ['#ffffff', '#d5ccbd'], add: ['#ffffff', '#d5ccbd'], suite: ['#ffe6b3', '#e0a54e'], slab: ['#f8f6f1', '#d8d0c2']},
  BUILD_PLINTH: [-6.8, 14.4, -6, 43],
  BUILD_NEIGHBOURS: [
    {id: 'n1', k: 'box', b: [-6.7, -0.9, 6, 19, 0, 6.2], m: 'ctx'},
    {id: 'n1r', k: 'gable', b: [-6.7, -0.9, 6, 19, 6.2, 8.6], ax: 'y', m: 'ctx'},
    {id: 'n2', k: 'box', b: [8.5, 14.3, 6, 19, 0, 6.8], m: 'ctx'},
    {id: 'n2r', k: 'gable', b: [8.5, 14.3, 6, 19, 6.8, 9], ax: 'y', m: 'ctx'},
    {id: 'n3', k: 'box', b: [9.6, 13.4, 31.2, 36.6, 0, 2.6], m: 'ctx'},
  ] as EnginePiece[],
  BUILD_TREES: [[-3.8, -3.2, 2.5], [11.4, -3.2, 2.4], [-3.4, 31.5, 2.7], [11.9, 26.2, 2.1]],
  /* the nine rows after the mock's re-timings (v29-engine.js :226-399), before the pace, the renovation splice and the rows hook; garden back */
  BUILD_SEQUENCES: [
    { pieces: [
      {id: 'e1', k: 'box', b: [0.9, 6.7, 6, 17, 0, 3], m: 'ctx'},
      {id: 'e2', k: 'box', b: [0.9, 6.7, 6, 17, 3, 6], m: 'ctx'},
      {id: 'eroof', k: 'gable', b: [0.9, 6.7, 6, 17, 6, 8.4], ax: 'y', m: 'ctx'},
    ] },
    { pieces: [
      {id: 'f1', k: 'box', b: [0.9, 6.7, 6, 23, 0, 2.8], m: 'neu', in: {slide: [0, -12], d: 120, u: 700}},
      {id: 'f2', k: 'box', b: [0.9, 6.7, 6, 23, 2.8, 5.6], m: 'neu', in: {drop: 6, d: 420, u: 520}},
      {id: 'f3', k: 'box', b: [0.9, 6.7, 6, 23, 5.6, 8.4], m: 'neu', in: {drop: 6, d: 610, u: 520}},
      {id: 'roofP', k: 'gable', b: [0.9, 6.7, 6, 23, 8.4, 10.8], ax: 'y', m: 'neu', in: {drop: 5, d: 820, u: 480}},
    ], out: {eroof: {lift: 7, d: 0, u: 380}, e2: {lift: 7, d: 80, u: 380}, e1: {lift: 7, d: 160, u: 380}} },
    { pieces: [
      {id: 'f1', k: 'box', b: [0.9, 6.7, 6, 23, 0, 2.8], m: 'neu'},
      {id: 'f2', k: 'box', b: [0.9, 6.7, 6, 23, 2.8, 5.6], m: 'neu', in: {drop: 6, d: 300, u: 520}},
      {id: 'f3', k: 'box', b: [0.9, 6.7, 6, 23, 5.6, 8.4], m: 'neu', in: {drop: 6, d: 480, u: 520}},
      {id: 'f4', k: 'box', b: [0.9, 6.7, 6, 23, 8.4, 10.2], m: 'neu', in: {grow: [0.9, 6.7, 6, 23, 8.4, 8.5], d: 680, u: 600}},
      {id: 'roofF2', k: 'box', b: [0.7, 6.9, 5.8, 23.2, 10.2, 10.6], m: 'neu', in: {drop: 5, d: 900, u: 440}},
    ], out: {roofP: {lift: 6, d: 0, u: 340}, f3: {lift: 7, d: 60, u: 340}, f2: {lift: 7, d: 120, u: 340}} },
    { pieces: [
      {id: 'f1', k: 'box', b: [0.9, 6.7, 6, 14.6, 0, 3.1], m: 'neu', in: {from: 'f1', d: 200, u: 640}},
      {id: 'f2', k: 'box', b: [0.9, 6.7, 6, 14.6, 3.1, 6.2], m: 'neu', in: {from: 'f2', d: 200, u: 640}},
      {id: 'b1', k: 'box', b: [0.9, 6.7, 15, 24, 0, 3.1], m: 'neu', in: {grow: [0.9, 6.7, 14.6, 14.65, 0, 3.1], d: 640, u: 620}},
      {id: 'b2', k: 'box', b: [0.9, 6.7, 15, 24, 3.1, 6.2], m: 'neu', in: {grow: [0.9, 6.7, 14.6, 14.65, 3.1, 6.2], d: 640, u: 620}},
      {id: 'roofF', k: 'box', b: [0.7, 6.9, 5.8, 24.2, 6.2, 6.7], m: 'neu', in: {drop: 5, d: 1080, u: 440}},
    ], out: {roofF2: {lift: 6, d: 0, u: 340}, f4: {lift: 6, d: 40, u: 340}, f3: {lift: 6, d: 80, u: 340}} },
    { pieces: [
      {id: 'f2', k: 'box', b: [0.9, 6.7, 6, 23, 2.8, 5.6], m: 'neu', in: {from: 'f1', d: 250, u: 600}},
      {id: 'f3', k: 'box', b: [0.9, 6.7, 6, 23, 5.6, 8.4], m: 'neu', in: {from: 'f2', d: 250, u: 600}},
      {id: 'su', k: 'box', b: [0.9, 6.7, 6, 23, 0, 2.8], m: 'suite', in: {slide: [0, -14], d: 550, u: 640}},
      {id: 'roofP', k: 'gable', b: [0.9, 6.7, 6, 23, 8.4, 10.8], ax: 'y', m: 'neu', in: {drop: 5, d: 1000, u: 460}},
    ], out: {roofF: {lift: 6, d: 0, u: 340}, b1: {into: [0.9, 6.7, 14.6, 14.65, 0, 3.1], d: 0, u: 460}, b2: {into: [0.9, 6.7, 14.6, 14.65, 3.1, 6.2],
      d: 0, u: 460}} },
    { pieces: [
      {id: 'h1', k: 'box', b: [0.9, 6.7, 6, 20, 0, 3.5], m: 'neu', in: {from: 'su', d: 280, u: 620}},
      {id: 'h2', k: 'box', b: [0.9, 6.7, 6, 20, 3.5, 7], m: 'neu', in: {from: 'f2', d: 280, u: 620}},
      {id: 'hroof', k: 'gable', b: [0.9, 6.7, 6, 20, 7, 9.4], ax: 'y', m: 'neu', in: {from: 'roofP', d: 280, u: 620}},
      {id: 'g1', k: 'box', b: [1.2, 6.4, 29.9, 36.4, 0, 2.7], m: 'neu', in: {grow: [1.2, 6.4, 29.9, 36.4, 0, 0.05], d: 400, u: 560}},
      {id: 'g2', k: 'box', b: [1.2, 6.4, 29.9, 36.4, 2.7, 4.9], m: 'neu', in: {grow: [1.2, 6.4, 29.9, 36.4, 2.7, 2.75], d: 680, u: 400}},
      {id: 'groof', k: 'gable', b: [1.2, 6.4, 29.9, 36.4, 4.9, 6.1], ax: 'x', m: 'neu', in: {grow: [1.2, 6.4, 29.9, 36.4, 4.9, 4.95], d: 880, u: 400}},
    ], out: {f3: {into: [0.9, 6.7, 6, 20, 7, 7], d: 560, u: 620}} },
    { pieces: [
      {id: 'h1', k: 'box', b: [0.9, 6.7, 6, 20, 0, 3.5], m: 'neu'},
      {id: 'h2', k: 'box', b: [0.9, 6.7, 6, 20, 3.5, 7], m: 'neu'},
      {id: 'hroof', k: 'gable', b: [0.9, 6.7, 6, 20, 7, 9.4], ax: 'y', m: 'neu'},
      {id: 'l1', k: 'box', b: [0.9, 6.7, 27.6, 36.4, 0, 3], m: 'neu', in: {from: 'g1', d: 260, u: 760}},
      {id: 'l2', k: 'box', b: [0.9, 6.7, 27.6, 36.4, 3, 5.9], m: 'neu', in: {from: 'g2', d: 260, u: 760}},
      {id: 'lroof', k: 'box', b: [0.8, 6.8, 27.5, 36.5, 5.9, 6.3], m: 'neu', in: {grow: [0.8, 6.8, 27.5, 36.5, 5.9, 5.95], d: 1000, u: 420}},
    ], out: {groof: {lift: 5, d: 0, u: 340}} },
    { pieces: [
      {id: 'e1', k: 'box', b: [0.9, 6.7, 6, 17, 0, 3], m: 'ctx', in: {from: 'h1', d: 0, u: 600}},
      {id: 'e2', k: 'box', b: [0.9, 6.7, 6, 17, 3, 6], m: 'ctx', in: {from: 'h2', d: 0, u: 600}},
      {id: 'eroof', k: 'gable', b: [0.9, 6.7, 6, 17, 6, 8.4], ax: 'y', m: 'ctx', in: {from: 'hroof', d: 0, u: 600}},
      {id: 'a1', k: 'box', b: [1.2, 6.4, 17, 23, 0, 3], m: 'add', in: {grow: [1.2, 6.4, 17, 17.05, 0, 3], d: 300, u: 700}},
      {id: 'a2', k: 'box', b: [1.2, 6.4, 17, 23, 3, 5.7], m: 'add', in: {grow: [1.2, 6.4, 17, 17.05, 3, 5.7], d: 420, u: 700}},
      {id: 'aroof', k: 'box', b: [1.1, 6.5, 17, 23.1, 5.7, 6.1], m: 'add', in: {drop: 4, d: 900, u: 420}},
    ], out: {lroof: {lift: 5, d: 0, u: 320}, l2: {lift: 6, d: 80, u: 360}, l1: {lift: 6, d: 160, u: 360}} },
    { pieces: [
      {id: 'f1', k: 'box', b: [0.9, 6.7, 6, 15.3, 0, 3.1], m: 'neu', in: {from: 'f1', d: 160, u: 640}},
      {id: 'f2', k: 'box', b: [0.9, 6.7, 6, 15.3, 3.1, 6.2], m: 'neu', in: {from: 'f2', d: 220, u: 640}},
      {id: 'f3', k: 'box', b: [0.9, 6.7, 6, 15.3, 6.2, 9.3], m: 'neu', in: {from: 'f3', d: 280, u: 640}},
      {id: 'b1', k: 'box', b: [0.9, 6.7, 16.1, 25.4, 0, 3.1], m: 'neu', in: {grow: [0.9, 6.7, 15.3, 15.4, 0, 3.1], d: 640, u: 620}},
      {id: 'b2', k: 'box', b: [0.9, 6.7, 16.1, 25.4, 3.1, 6.2], m: 'neu', in: {grow: [0.9, 6.7, 15.3, 15.4, 3.1, 6.2], d: 710, u: 620}},
      {id: 'b3', k: 'box', b: [0.9, 6.7, 16.1, 25.4, 6.2, 9.3], m: 'neu', in: {grow: [0.9, 6.7, 15.3, 15.4, 6.2, 9.3], d: 780, u: 620}},
      {id: 'roofF', k: 'box', b: [0.7, 6.9, 5.8, 25.6, 9.3, 9.8], m: 'neu', in: {drop: 5, d: 1080, u: 440}},
    ], out: {aroof: {lift: 5, d: 0, u: 320}, a2: {lift: 6, d: 60, u: 340}, a1: {lift: 6, d: 120, u: 340}, eroof: {lift: 6, d: 0, u: 340},
      e2: {lift: 7, d: 80, u: 360}, e1: {lift: 7, d: 160, u: 360}} },
  ] as EngineRow[],
  BUILD_BPR_MARK: {viewBox: '0 0 32 32', rect: {x: 0.25, y: 0.25, w: 31.5, h: 31.5, rx: 7, fill: '#ffffff', stroke: '#e9e3d8', strokeWidth: 0.5},
    paths: [{d: 'M3 21.5L16 29V30.7L3 23.2Z', fill: '#e6dfd2'}, {d: 'M16 29L29 21.5V23.2L16 30.7Z', fill: '#d8d0c2'},
    {d: 'M3 21.5L16 14L29 21.5L16 29Z', fill: '#f8f6f1'},
    {d: 'M6.2 21.5L16 15.84L25.8 21.5L16 27.16Z', fill: '#f59e0b', fillOpacity: 0.22, stroke: '#d98a00', strokeWidth: 0.8},
    {d: 'M16 25.6L22.93 21.6L27.2 22.4L20.4 26.4Z', fill: '#46321e', fillOpacity: 0.16},
    {d: 'M9.94 22.1L16 25.6V18.6L12.97 12.35L9.94 15.1Z', fill: '#ffffff'}, {d: 'M16 25.6L22.93 21.6V14.6L16 18.6Z', fill: '#ddd4c6'},
    {d: 'M12.97 12.35L19.9 8.35L22.93 14.6L16 18.6Z', fill: '#efe8dc'},
    {d: 'M9.94 22.1L16 25.6L22.93 21.6V14.6L19.9 8.35L12.97 12.35L9.94 15.1Z M16 25.6V18.6L12.97 12.35 M16 18.6L22.93 14.6', fill: 'none', stroke: '#8a8172', strokeOpacity: 0.55, strokeWidth: 0.55}]},
  BUILD_STAGE: {label: {swapAt: 180, swapOut: 160, swapIn: 300, outShift: 8, inShift: 10, firstShift: 12, foldShift: 8}, city: {sink: 26, fadeTail: 450},
    model: {appear: 400, fadeFrom: 0.9},
    bylaw: {enterShift: 26, exitShift: 14, scaleFrom: 0.97, rowH: 26, rollPow: 3.2, tickFrom: 0.5, tickBack: 1.4},
    cover: {cardShift: 30, cardScaleFrom: 0.96, headShift: 8, dealShift: 20, dealScaleFrom: 0.85, captionShift: 4, captionFrom: 0.2, wordmark: 0.88, wordmarkOut: 300}},
  BUILD_PACE: 2,
  BUILD_SWING: {past: 12, back: 4, peakAt: 1700},
  /* the garden suite's y (v29-engine.js :46, RR-1165): back (the tuner's rows) or front */
  GARDEN_Y: { back: [29.9, 36.4], front: [26, 32.5] },
  PHONE_VIEW: { W: 358, H: 440, K: 1 },
  /* the corner lot's side street width and the west shift (:927), the ground veil over the basement (:945) */
  CORNER: { SIDE: 6.0, WEST_SHIFT: -22.8, VEIL: 0.6 },
  /* the resting angles and scales, the plate pin and the hand-over (:1051-1059) */
  BUILD_CAMERA_V4: { stops: [116, 130, 90, 70, 40, 10, 0, 100], scales: [6.5, 9, 6.7, 5.5, 4.7, 6.6, 8, 6.7], pinY: 0.672, pinBlend: [3650, 500] },
};
export type EngineNumbers = typeof ENGINE_RAW;
/** The engine's tables, deeply readonly; an instance works on its own JSON copy. */
export const ENGINE_NUMBERS: DeepReadonly<EngineNumbers> = ENGINE_RAW;
/** The motion numbers the ported rowFix and liftH read: grow (m/s, v29-settings.js :15) and PV, the easing's peak speed (v29-motion.js :19).
 *  task-563 C1 (MF-151; PLAN-563-v4 section 1.1): the ceilings, rest speeds, knot sizes and the shortest move the motion rules read (v29-settings.js
 *  :9-18): turn and turnAcc (degrees a second, and a second per second), place and placeAcc (px at a 390 px phone), scale and scaleAcc (percent),
 *  restTurn, restScale and restPlace (per second), knotTurn, knotScale and knotPlace, minMove (ms). noSpin and guardWindow are page code's, not ported. */
export const ENGINE_MOTION = {
  grow: 14, PV: 1.875,
  turn: 55, turnAcc: 110, place: 220, placeAcc: 520, scale: 40, scaleAcc: 100,
  restTurn: 0.5, restScale: 0.3, restPlace: 2, knotTurn: 2, knotScale: 3, knotPlace: 8, minMove: 300,
} as const;
/** task-563 C1: the size table by phone height class (v29-settings.js :27-30): Loader bubble 2's size, the tour's two opening lines, its captions, the
 *  closing headline and large numbers (px), the concepts box's largest height share and the one gap; narrow multiplies every text size below 375 px wide. */
export const ENGINE_SIZES = {
  Shorter: { bubble: 1, open: [22, 16], cap: 12.5, head: 19.5, closeNum: 31, concept: 0.94, gap: 8 },
  Standard: { bubble: 2, open: [24, 17], cap: 13, head: 21, closeNum: 34, concept: 1.00, gap: 8 },
  Large: { bubble: 3, open: [26, 18.5], cap: 14, head: 23, closeNum: 38, concept: 1.10, gap: 8 },
  narrow: 0.92,
} as const;
// ===== SECTION NUMBERS (task-562 C2; MF-150; PLAN-562-v4 section 3.2; RR-1289) =====
/** The pre-built sections' materials, [light, dark] pairs: base (the sections file :20) and ext (the sections extension :7-8), merged in that order. */
export const SECTION_MATERIALS = {
  base: { metal: ['#dcdedb', '#8c928e'], brick: ['#c98c6e', '#8c5843'], fascia: ['#f3f1ec', '#b7b2a9'], band: ['#d8cfc1', '#9b8f7d'] },
  ext: {
    stucco: ['#efe9df', '#aba293'], lap: ['#e7e2d7', '#9c9585'], batten: ['#dfe2dd', '#8f9690'], stonev: ['#d3c9ba', '#877c6b'], panel: ['#dad7d0', '#8f8b83'],
    coping: ['#cfd2cf', '#7f8481'], cornice: ['#f4f1ea', '#b9b3a8'], gutter: ['#e4e6e3', '#9aa09c'], deck: ['#c9a982', '#82674b'], step: ['#dedad1', '#9d978c'],
  },
} as const;
/** The skins the sections draw by the engine's skin kinds, metres and screen px: the seam's line and width and the brick (the sections file :21), the
 *  lap, batten and panel skins (the extension :12-14), the stone and shingle courses (v29-settings.js :107-108). */
export const SECTION_SKINS = {
  seam: { line: 'rgba(64,70,68,.34)', w: 0.32 },
  brick: { course: 0.3, len: 0.9, line: 'rgba(252,244,234,.62)', w: 0.32 },
  lap: { course: 0.18, len: 999, line: 'rgba(84,76,64,.34)', w: 0.3 },
  batten: { gap: 0.4, line: 'rgba(66,72,68,.42)', w: 0.42 },
  panel: { course: [1.2], len: [2.4], line: 'rgba(70,70,66,.36)', w: 0.34 },
  stone: { course: [0.24, 0.18, 0.3], len: [0.55, 0.38, 0.7, 0.45, 0.62], line: 'rgba(116,100,80,.42)', w: 0.34 },
  shingle: { course: 0.28, tab: 0.4, siding: 0.2, line: 'rgba(250,246,240,.2)', w: 0.3 },
} as const;
