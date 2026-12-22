// SPEC LINK: docs/specs/02-web-admin/mcadopt-standard.md (section 1: the engine core, now also holding the pre-built sections code, enters once),
//            docs/specs/03-mobile/99_mobile_state_architecture.md (animation and drawing maths are client-side, pure)
//
// task-562 C2 (MF-150; PLAN-562-v4 section 3.3; RR-1289 "yes": the pre-built sections enter with the engine in card 4, the City trial concept stays
// out; the hybrid engine design of RR-1249 and RR-1253): the pre-built sections, ported typed beside buildScene.ts. A part is a small function of its
// parameters that returns pieces in the engine's own terms (id, k, b, m, face) and each piece's skin; compile runs a concept's parts and returns the
// engine's lot, plinth, setbacks, pieces, rooms and skins. Ported from the sections file (lines 14-68 and the return members at :80) with the sections
// extension (lines 7-63) and its four splice edits, all named with their sha256 in mobile/src/constants/engine-port-record.json; the function text and
// its order of arithmetic are kept as written, so the parts equal the pinned files (mobile/__tests__/fixtures/engine/sections.parity.json). The concept
// is a typed parameter: no concept data, sample, page text or sheet code enters with this card. Numbers are SECTION_MATERIALS and SECTION_SKINS.
import { SECTION_MATERIALS, SECTION_SKINS } from '../constants/buildAnimation';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- a part's parameters and returns are the mock's dynamic shapes; the factory's API is typed
type Dyn = any;
/** A number of a concept: [millimetres, its sheet tag]. */
export type ConceptNumber = [number, string];
/** A concept: its name, wall material, named numbers (and defaults), the parts it places in order, its rooms; style is the bubble's word key. */
export type ConceptData = {
  name: string; material: string; nums: Record<string, ConceptNumber>; defaults: Record<string, ConceptNumber>;
  parts: [string, Record<string, Dyn>][];
  rooms: { g: Dyn[][]; gOpen: Record<string, number[]>; u: Dyn[][]; uOpen: Record<string, number[]> };
  style?: string;
};
type Mutable<T> = T extends readonly (infer U)[] ? Mutable<U>[] : T extends object ? { -readonly [K in keyof T]: Mutable<T[K]> } : T;
const sectionCopy = <T>(v: T): Mutable<T> => JSON.parse(JSON.stringify(v)) as Mutable<T>;
// SECTIONS PORT BEGIN (task-562)
export function makeSections(concept: ConceptData) {
  var LANE = concept;
  var MM = function (v: Dyn) { return v / 1000; };
  /* a number of the data file: a name from nums or defaults, "A-B" sums of names, or mm as written */
  function num(x: Dyn): number { if (typeof x === 'number') return MM(x); var s = String(x), m = /^([A-Z0-9]+)([+-])([A-Z0-9]+)$/.exec(s); if (m) return m[2] === '+' ? num(m[1]) + num(m[3]) : num(m[1]) - num(m[3]);
    var e = LANE.nums[s] || LANE.defaults[s]; if (!e) throw new Error('sections: no number ' + s); return MM(e[0]); }
  /* the materials the parts use (Daylight tones, the engine's light / dark pairs) */
  var MAT: Record<string, string[]> = sectionCopy(SECTION_MATERIALS.base);
  var SEAM = { gap: num('SEAM'), line: SECTION_SKINS.seam.line, w: SECTION_SKINS.seam.w }, BRICK = sectionCopy(SECTION_SKINS.brick);   /* brick: the same skin as the measured concept's */
  /* ---------- the parts ---------- */
  function C(o: Dyn) { return { x: function (u: number) { return o.ox + u; }, y: function (v: Dyn) { return o.oy + v; } }; }
  /* a thin box on one face of the wall plane at v (front: the yard side, outward toward smaller y; rear: the lane side), u along the face, d0..d1 out from the wall */
  function onFace(c: Dyn, face: Dyn, vw: Dyn, u0: Dyn, u1: Dyn, z0: Dyn, z1: Dyn, d0: Dyn, d1: Dyn) { var X0 = c.x(u0), X1 = c.x(u1), Y = c.y(vw);
    if (face === 'front') return [X0, X1, Y - d1, Y - d0, z0, z1]; if (face === 'rear') return [X0, X1, Y + d0, Y + d1, z0, z1];
    if (face === 'east') { var XE = c.x(vw); return [XE - d1, XE - d0, c.y(u0), c.y(u1), z0, z1]; } if (face === 'west') { var XW = c.x(vw); return [XW + d0, XW + d1, c.y(u0), c.y(u1), z0, z1]; }   /* v33: the side walls (vw = the wall's line across, u along it) */
    throw new Error('face ' + face); }
  var P: Record<string, (o: Dyn, c: Dyn, mat?: Dyn, n?: Dyn) => Dyn> = {
    wall: function (o: Dyn, c: Dyn, mat: Dyn) { var b = [c.x(num(o.u[0])), c.x(num(o.u[1])), c.y(num(o.v[0])), c.y(num(o.v[1])), num(o.z[0]), num(o.z[1])], mt = o.mat || mat, sk = skinOf(mt);   /* v33: every skin by its table (metal and brick as v29) */
      return { pieces: [{ id: o.id, k: 'box', b: b, m: mt }], skins: [[o.id, sk]] }; },
    floor: function (o: Dyn, c: Dyn) { var b = [c.x(num(o.u[0])), c.x(num(o.u[1])), c.y(num(o.v[0])), c.y(num(o.v[1])), 0, num('SLAB')];
      return { pieces: [{ id: o.id, k: 'box', b: b, m: 'found' }], footprint: [b.slice(0, 4)] }; },
    roof: function (o: Dyn, c: Dyn) { var top = num(o.top), fd = num('FD'), oh = o.oh.map(num), u0 = num(o.u[0]), u1 = num(o.u[1]), v0 = num(o.v[0]), v1 = num(o.v[1]);
      var fb = [c.x(u0) - oh[0], c.x(u1) + oh[1], c.y(v0) - oh[2], c.y(v1) + oh[3], top - fd, top], db = [c.x(u0) + 0.1, c.x(u1) - 0.1, c.y(v0) + 0.1, c.y(v1) - 0.1, top - fd + 0.02, top + 0.012];
      return { pieces: [{ id: o.id + 'Fascia', k: 'box', b: fb, m: 'fascia', roof: true }, { id: o.id, k: 'box', b: db, m: 'roof', roof: true }],
        skins: [[o.id + 'Fascia', { mat: MAT.fascia, detail: { k: 'fascia' } }], [o.id, { mat: ['#bdb7ad', '#7f796f'] }]] }; },   /* the gravel deck a little above the fascia's top, so it shows from above */
    window: function (o: Dyn, c: Dyn) { var f = 0.07, b0 = onFace(c, o.face, o.vw, o.u0 - f, o.u1 + f, o.z0 - f, o.z1 + f, 0, 0.06), b1 = onFace(c, o.face, o.vw, o.u0, o.u1, o.z0, o.z1, 0.06, 0.1);
      return { pieces: [{ id: o.id + 'T', k: 'box', b: b0, m: 'trim', face: o.face }, { id: o.id, k: 'box', b: b1, m: 'glass', face: o.face }], skins: [[o.id, { detail: { k: 'win', n: 1, mu: '' } }]] }; },
    door: function (o: Dyn, c: Dyn) { var f = 0.07, b0 = onFace(c, o.face, o.vw, o.u0 - f, o.u1 + f, o.z0, o.z1 + f, 0, 0.06), b1 = onFace(c, o.face, o.vw, o.u0, o.u1, o.z0, o.z1, 0.06, 0.1);
      return { pieces: [{ id: o.id + 'T', k: 'box', b: b0, m: 'trim', face: o.face }, { id: o.id, k: 'box', b: b1, m: 'door', face: o.face }], skins: [[o.id, { mat: ['#e9e6e0', '#9d978d'], detail: { k: 'sdoor', hand: o.hand || 'r' } }]] }; },
    garage: function (o: Dyn, c: Dyn) { var f = 0.08, b0 = onFace(c, o.face, o.vw, o.u0 - f, o.u1 + f, o.z0, o.z1 + f, 0, 0.06), b1 = onFace(c, o.face, o.vw, o.u0, o.u1, o.z0, o.z1, 0.06, 0.1);
      return { pieces: [{ id: o.id + 'T', k: 'box', b: b0, m: 'trim', face: o.face }, { id: o.id, k: 'box', b: b1, m: 'gdoor', face: o.face }], skins: [[o.id, { detail: { k: 'gsec', n: 4 } }]] }; },
    band: function (o: Dyn, c: Dyn) { var out: Dyn = { pieces: [], skins: [] }, u = 0, i = 0, vw = num(o.v);
      o.run.forEach(function (w: Dyn) { var L = MM(Math.abs(w)); if (w > 0) { var id = o.id + (++i); out.pieces.push({ id: id, k: 'box', b: onFace(c, o.face, vw, u, u + L, num(o.z[0]), num(o.z[1]), 0, 0.04), m: o.mat || 'band', face: o.face }); out.skins.push([id, { mat: MAT[o.mat || 'band'], stone: sectionCopy(SECTION_SKINS.stone) }]); } u += L; });
      return out; },
    stair: function (o: Dyn, c: Dyn) { var r = { k: 'stair', b: [c.x(MM(o.u[0])), c.x(MM(o.u[1])), c.y(MM(o.v[0])), c.y(MM(o.v[1]))] }, r2 = { k: 'stair', b: [c.x(MM(o.u[0])), c.x(MM(o.u[1])), c.y(MM(o.v2[0])), c.y(MM(o.v2[1]))] };
      return { pieces: [], rooms: [r], rooms2: [r2], treads: Math.round(num(o.rise) / num('RISE')) - 4 }; },   /* the plans draw the treads (their rule adds 4) */
    openings: function (o: Dyn, c: Dyn, mat: Dyn, n: number) { var out: Dyn = { pieces: [], skins: [] }, u = 0, vw = num(o.v), z = num(o.z), side = o.face === 'front' ? 'y' : 'l', j = 0;
      o.run.forEach(function (x: Dyn) { if (typeof x === 'number') { u += MM(x); return; } var w = num(x), id = side + n + '_' + (++j), r;
        if (/^W/.test(x)) r = P.window({ id: id, face: o.face, vw: vw, u0: u, u1: u + w, z0: z + num('SILL'), z1: z + num('SILL') + num('WH') }, c);
        else if (/^D/.test(x)) r = P.door({ id: id, face: o.face, vw: vw, u0: u, u1: u + w, z0: z, z1: z + num('DH'), hand: u < num('BW') / 2 ? 'r' : 'l' }, c);
        else r = P.garage({ id: id, face: o.face, vw: vw, u0: u, u1: u + w, z0: z, z1: z + num('GH') }, c);
        out.pieces = out.pieces.concat(r.pieces); out.skins = out.skins.concat(r.skins); u += w; });
      return out; }
  };
  Object.assign(MAT, sectionCopy(SECTION_MATERIALS.ext));
  /* the skin of each wall material, drawn by the engine's existing skin kinds (no new drawing code): metal = standing seams; brick = courses; stucco = plain render;
     lap siding = horizontal courses (the brick skin with no joints); board and batten = battens (the seam skin, wider apart and heavier); stone veneer = the
     measured concept's ashlar courses; fibre cement panels = a panel grid (the stone skin with one course and one joint length) */
  var V33SK: Record<string, (sk: Dyn) => void> = { metal: function (sk: Dyn) { sk.seam = SEAM; }, brick: function (sk: Dyn) { sk.brick = BRICK; }, stucco: function () {},
    lap: function (sk: Dyn) { sk.brick = sectionCopy(SECTION_SKINS.lap); }, batten: function (sk: Dyn) { sk.seam = sectionCopy(SECTION_SKINS.batten); },
    stonev: function (sk: Dyn) { sk.stone = sectionCopy(SECTION_SKINS.stone); }, panel: function (sk: Dyn) { sk.stone = sectionCopy(SECTION_SKINS.panel); } };
  function skinOf(mt: Dyn) { var sk = { mat: MAT[mt] }; (V33SK[mt] || V33SK.brick)(sk); return sk; }
  /* four strips round the plan rectangle (front, rear, east, west), t thick inward from its outer line, the outer line moved out by out */
  function ring(o: Dyn, c: Dyn, z0: Dyn, z1: Dyn, t: Dyn, out: Dyn) { var x0 = c.x(num(o.u[0])) - out, x1 = c.x(num(o.u[1])) + out, y0 = c.y(num(o.v[0])) - out, y1 = c.y(num(o.v[1])) + out;
    return [['F', [x0, x1, y0, y0 + t, z0, z1]], ['R', [x0, x1, y1 - t, y1, z0, z1]], ['E', [x0, x0 + t, y0 + t, y1 - t, z0, z1]], ['W', [x1 - t, x1, y0 + t, y1 - t, z0, z1]]]; }
  Object.assign(P, {
    /* parapet (u, v, z = roof top, h, t; mat = the wall's unless given): four low walls in the wall's material and skin, and a metal coping a little wider on top */
    parapet: function (o: Dyn, c: Dyn, mat: Dyn) { var mt = o.mat || mat, z = num(o.z), h = MM(o.h), t = MM(o.t), cp = 0.05, out: Dyn = { pieces: [], skins: [] };
      ring(o, c, z, z + h - cp, t, 0).forEach(function (s) { var id = o.id + s[0]; out.pieces.push({ id: id, k: 'box', b: s[1], m: mt, roof: true }); out.skins.push([id, skinOf(mt)]); });
      ring(o, c, z + h - cp, z + h, t + 0.06, 0.03).forEach(function (s) { var id = o.id + 'Cap' + s[0]; out.pieces.push({ id: id, k: 'box', b: s[1], m: 'coping', roof: true }); out.skins.push([id, { mat: MAT.coping }]); });
      return out; },
    /* cornice (u, v, z = wall top, h, out): a band that stands out from the wall round the top, with its soffit line (the fascia detail) */
    cornice: function (o: Dyn, c: Dyn) { var z = num(o.z), h = MM(o.h), oo = MM(o.out), out: Dyn = { pieces: [], skins: [] };
      ring(o, c, z - h, z, oo + 0.05, oo).forEach(function (s) { var id = o.id + s[0]; out.pieces.push({ id: id, k: 'box', b: s[1], m: 'cornice', roof: true }); out.skins.push([id, { mat: MAT.cornice, detail: { k: 'fascia' } }]); });
      return out; },
    /* roof deck (u, v, top): a flat roof's deck alone, for a roof edge drawn by another part (parapet, cornice) */
    roofdeck: function (o: Dyn, c: Dyn) { var top = num(o.top), b = [c.x(num(o.u[0])) + 0.1, c.x(num(o.u[1])) - 0.1, c.y(num(o.v[0])) + 0.1, c.y(num(o.v[1])) - 0.1, top - 0.02, top + 0.012];
      return { pieces: [{ id: o.id, k: 'box', b: b, m: 'roof', roof: true }], skins: [[o.id, { mat: ['#bdb7ad', '#7f796f'] }]] }; },
    /* gable roof (u, v, eave, ridge, ax, oh = [side, end]): the engine's gable piece with the measured concept's shingles and shingle-siding gable ends */
    gable: function (o: Dyn, c: Dyn) { var oh = (o.oh || [0, 0]).map(num), b = [c.x(num(o.u[0])) - oh[0], c.x(num(o.u[1])) + oh[0], c.y(num(o.v[0])) - oh[1], c.y(num(o.v[1])) + oh[1], num(o.eave), num(o.ridge)];
      return { pieces: [{ id: o.id, k: 'gable', b: b, m: 'roof', ax: o.ax || 'y' }], skins: [[o.id, { shingle: sectionCopy(SECTION_SKINS.shingle), detail: { k: 'ends', mat: ['#ddd5c8', '#9c9284'], sh: 1 } }]] }; },
    /* gutter (face, v = wall line, u along it, z = eave, out = the eave's overhang): the eavestrough along an eave (GSH-0 A3 METAL EAVESTROUGH) */
    gutter: function (o: Dyn, c: Dyn) { var oo = num(o.out), b = onFace(c, o.face, num(o.v), num(o.u[0]) - oo, num(o.u[1]) + oo, num(o.z) - 0.14, num(o.z), oo, oo + 0.12);
      return { pieces: [{ id: o.id, k: 'box', b: b, m: 'gutter', face: o.face, roof: true }], skins: [[o.id, { mat: MAT.gutter }]] }; },
    /* window group (face, v = wall line, u0, z0, n, w, h, mull): n windows side by side in one frame with mullions (GSH-0 A3 three ganged windows; L2F-0 A4) */
    wgroup: function (o: Dyn, c: Dyn) { var vw = num(o.v), u = num(o.u0), z0 = num(o.z0), w = num(o.w), h = num(o.h), m = MM(o.mull || 100), n = o.n || 1, f = 0.07, W = n * w + (n - 1) * m, out: Dyn = { pieces: [], skins: [] };
      out.pieces.push({ id: o.id + 'T', k: 'box', b: onFace(c, o.face, vw, u - f, u + W + f, z0 - f, z0 + h + f, 0, 0.06), m: 'trim', face: o.face });
      for (var i = 0; i < n; i++) { var a = u + i * (w + m), id = o.id + (i + 1); out.pieces.push({ id: id, k: 'box', b: onFace(c, o.face, vw, a, a + w, z0, z0 + h, 0.06, 0.1), m: 'glass', face: o.face }); out.skins.push([id, { detail: { k: 'win', n: 1, mu: '' } }]); }
      return out; },
    /* front steps (face, v = wall line, u, rise, n, tread): n concrete steps out from the wall, the top one nearest it (Kersdale's steps) */
    steps: function (o: Dyn, c: Dyn) { var vw = num(o.v), u0 = num(o.u[0]), u1 = num(o.u[1]), n = o.n || 2, R = MM(o.rise) / n, T = MM(o.tread), out: Dyn = { pieces: [], skins: [] };
      for (var i = 0; i < n; i++) { var id = 'steps' + (o.id === 'steps' ? '' : o.id) + (i + 1); out.pieces.push({ id: id, k: 'box', b: onFace(c, o.face || 'front', vw, u0, u1, 0, R * (n - i), T * i, T * (i + 1)), m: 'step' }); out.skins.push([id, { mat: MAT.step }]); }
      return out; },
    /* porch (u, v in front of the wall, h = floor, post, posts, low, high): a wood floor, square posts along its front, a shed roof rising to the wall (Kersdale's porch) */
    porch: function (o: Dyn, c: Dyn) { var u0 = num(o.u[0]), u1 = num(o.u[1]), v0 = num(o.v[0]), v1 = num(o.v[1]), h = MM(o.h), ps = MM(o.post), n = Math.max(2, o.posts || 2), lo = MM(o.low), hi = MM(o.high), out: Dyn = { pieces: [], skins: [] };
      out.pieces.push({ id: o.id + 'Floor', k: 'box', b: [c.x(u0), c.x(u1), c.y(v0), c.y(v1), 0, h], m: 'deck' }); out.skins.push([o.id + 'Floor', { mat: MAT.deck }]);
      for (var i = 0; i < n; i++) { var u = u0 + 0.05 + (u1 - u0 - 0.1 - ps) * i / (n - 1); out.pieces.push({ id: 'post' + o.id + (i + 1), k: 'box', b: [c.x(u), c.x(u + ps), c.y(v0 + 0.05), c.y(v0 + 0.05 + ps), h, lo], m: 'trim' }); }
      out.pieces.push({ id: o.id + 'Roof', k: 'shed', b: [c.x(u0) - 0.15, c.x(u1) + 0.15, c.y(v0) - 0.15, c.y(v1), lo, hi], m: 'roof', ax: 'y1' }); out.skins.push([o.id + 'Roof', { shingle: sectionCopy(SECTION_SKINS.shingle) }]);
      return out; },
    /* deck (u, v out from the rear wall, h, rail, post, bays): a wood deck, posts round its three open sides, a top rail and a middle rail (Kersdale's rear deck) */
    deck: function (o: Dyn, c: Dyn) { var u0 = num(o.u[0]), u1 = num(o.u[1]), v0 = num(o.v[0]), v1 = num(o.v[1]), h = MM(o.h), r = MM(o.rail), ps = MM(o.post), n = Math.max(1, o.bays || 2), rt = 0.06, out: Dyn = { pieces: [], skins: [] };
      out.pieces.push({ id: o.id, k: 'box', b: [c.x(u0), c.x(u1), c.y(v0), c.y(v1), 0, h], m: 'deck' }); out.skins.push([o.id, { mat: MAT.deck }]);
      var at = []; for (var i = 0; i <= n; i++) at.push([u0 + (u1 - u0 - ps) * i / n, v1 - ps]); at.push([u0, v0 + (v1 - v0 - ps) / 2], [u1 - ps, v0 + (v1 - v0 - ps) / 2]);
      at.forEach(function (q, j) { out.pieces.push({ id: 'post' + o.id + (j + 1), k: 'box', b: [c.x(q[0]), c.x(q[0] + ps), c.y(q[1]), c.y(q[1] + ps), h, h + r], m: 'trim' }); });
      [[h + r - rt, h + r], [h + r * 0.45, h + r * 0.45 + rt]].forEach(function (z, j) { var s = j ? 'Mid' : 'Top';
        out.pieces.push({ id: 'post' + o.id + 'Rail' + s + 'R', k: 'box', b: [c.x(u0), c.x(u1), c.y(v1) - rt, c.y(v1), z[0], z[1]], m: 'trim' });
        out.pieces.push({ id: 'post' + o.id + 'Rail' + s + 'E', k: 'box', b: [c.x(u0), c.x(u0) + rt, c.y(v0), c.y(v1) - rt, z[0], z[1]], m: 'trim' });
        out.pieces.push({ id: 'post' + o.id + 'Rail' + s + 'W', k: 'box', b: [c.x(u1) - rt, c.x(u1), c.y(v0), c.y(v1) - rt, z[0], z[1]], m: 'trim' }); });
      return out; }
  });
  /* ---------- the concept: the data file run through the parts ---------- */
  function compile() { var mat = LANE.material;   /* the concept's material (the mock's page switch is not ported) */
    var side = (num('LOTW') - num('BW')) / 2, yard = num('YARD'), c = C({ ox: side, oy: yard }), pieces: Dyn[] = [], skins: Record<string, Dyn> = {}, fp: Dyn[] = [], rooms: Dyn[] = [], rooms2: Dyn[] = [], treads = 12, used: Dyn[] = [];
    LANE.parts.forEach(function (e, n) { var part = P[e[0]]; if (!part) throw new Error('sections: no part ' + e[0]); var r = part(e[1], c, mat, n); used.push({ part: e[0], id: e[1].id || null, pieces: r.pieces ? r.pieces.length : 0 }); if (r.pieces) pieces = pieces.concat(r.pieces); (r.skins || []).forEach(function (s: Dyn) { skins[s[0]] = s[1]; });
      if (r.footprint) fp = fp.concat(r.footprint); if (r.rooms) rooms = rooms.concat(r.rooms); if (r.rooms2) rooms2 = rooms2.concat(r.rooms2); if (r.treads) treads = r.treads; });
    var RM = function (L: Dyn) { return L.map(function (q: Dyn) { var o: Dyn = { k: q[0], b: [c.x(MM(q[1])), c.x(MM(q[2])), c.y(MM(q[3])), c.y(MM(q[4]))], label: q[5] }; if (q[6]) o.to = q[6]; return o; }); };
    var OP = function (O: Dyn) { var o: Record<string, number[]> = {}; Object.keys(O).forEach(function (k) { o[k] = [c.x(MM(O[k][0])), c.y(MM(O[k][1]))]; }); return o; };
    var up = [c.x(0), c.x(num('BW')), c.y(num('ST')), c.y(num('GL'))];
    var lot = { w: num('LOTW'), d: yard + num('GL') + num('RY') };
    var K = { lot: lot, plinth: [3, 3, 3.5, 3], setbacks: { front: yard, rear: num('RY'), east: side, west: side }, pieces: pieces,
      rooms: { rooms: RM(LANE.rooms.g).concat(rooms), open: OP(LANE.rooms.gOpen), footprint: fp, wallOut: 0.15, wallIn: 0.1, outdoor: [], extraOpenings: [], stairTreads: treads },
      rooms2: { rooms: RM(LANE.rooms.u).concat(rooms2), open: OP(LANE.rooms.uOpen), footprint: [up], wallOut: 0.15, wallIn: 0.1, outdoor: [], extraOpenings: [], stairTreads: treads },
      key: { LOT_W: lot.w, LOT_D: lot.d, BW: num('BW'), BL: num('GL'), SB_F: yard, SB_R: num('RY'), SB_W: side, SB_E: side, H_RIDGE: num('H'), H_EAVE: num('H'), STOREYS: 2, FP: num('FP') } };
    return { K: K, skins: skins, mat: mat, used: used }; }
  return { parts: P, compile: compile, MAT: MAT, num: num };
}
/** The sections factory's return: the parts, the compile of the concept, the materials and the number reader. */
export type Sections = ReturnType<typeof makeSections>;
// SECTIONS PORT END
