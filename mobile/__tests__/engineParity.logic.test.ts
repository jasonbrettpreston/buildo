/** @jest-environment node */
// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md (pure logic tests under mobile/__tests__), docs/specs/02-web-admin/mcadopt-standard.md
//            (section 1: the engine core enters once, as the one shared engine; RR-1278, RR-1281, RR-1289)
//
// task-562 (MF-150; PLAN-562-v4 sections 3.6 and 5, T1): the engine parity frames. Each frames file names the pinned mock files it was made from by
// role and sha256; every role must match its entry in mobile/src/constants/engine-port-record.json. The repo engine is run on each frame's inputs:
// scalars compare exactly, lists and strings by the sha256 of canonical JSON (NaN, Infinity and undefined kept as strings), SVG also by byte length.
// task-563 (MF-151; PLAN-563-v4 section 4.7, T1): the motion block. motion.parity.json holds ten synthetic camera tracks (keyframes and the sampler
// rule in words, no sampled arrays) and 93 records of the pinned motion file's rules and size table; the repo's MOTION and SIZE (buildFrame.ts) equal
// them, and planted changes p1 to p6 are caught.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ENGINE_MOTION, ENGINE_NUMBERS, ENGINE_SIZES, LOADER_ROWS } from '../src/constants/buildAnimation';
import { makeMotion, makeSize, MOTION, SIZE } from '../src/lib/buildFrame';
import { cityLayerCorner, engineFor, glowXOf, loaderNeighbours, makeEngine, type Engine, type EngineConfig } from '../src/lib/buildScene';
import { makeSections, type ConceptData, type Sections } from '../src/lib/buildSections';
import { conceptFit, ELEMENT_KEYS, type FitConcept, type FitRules, type MaxBuild } from '../src/lib/conceptFit';
import shippedRules from '../src/constants/concept-fit-rules.json';

type Mock = { role: string; sha256: string };
type RecordFile = { role: string; name: string; version: string; bytes: number; sha256: string; portedTo: string[]; scope: string };
type PortRecord = { schema: string; files: RecordFile[] };
type SceneFrame = { c: string; k: number; t: number; n?: number[]; o?: number; p?: [number, string]; g?: [string, number]; h?: string };
type SceneFile = { schema: string; mocks: Mock[]; inputs: { configs: { c: string; cfg: EngineConfig; setup?: { corner?: boolean; lane?: boolean } }[] }; consts: Record<string, { city: string; land: number[]; marks: unknown }>; frames: SceneFrame[] };

type SectionsFile = { schema: string; mocks: Mock[]; inputs: { origin: number[]; materials: string[]; concept: ConceptData; joinMaterials: Record<string, string[]>; free: [string, Record<string, unknown>][]; withMat: [string, Record<string, unknown>][] }; frames: Record<string, unknown>[] };

const FIX = path.resolve(__dirname, 'fixtures/engine');
const readJson = <T>(file: string): T => {
  let text: string;
  try { text = fs.readFileSync(file, 'utf8'); } catch { throw new Error(`parity: cannot read ${path.basename(file)}`); }
  return JSON.parse(text) as T;
};
const need = (o: object, keys: string[], what: string): void => { for (const k of keys) if (!(k in o)) throw new Error(`parity: ${what} lacks ${k}`); };
export const canon = (v: unknown): string => JSON.stringify(v, (_k, x: unknown) => (x === undefined ? 'undefined' : typeof x === 'number' && !Number.isFinite(x) ? String(x) : x));
export const sha = (s: string): string => crypto.createHash('sha256').update(s).digest('hex');
export const shaOf = (v: unknown): string => sha(canon(v));
const record = (): PortRecord => { const r = readJson<PortRecord>(path.resolve(__dirname, '../src/constants/engine-port-record.json')); need(r, ['schema', 'files'], 'the port record'); return r; };

/** Every role a frames file lists must exist in the record with the same sha256; an unknown role or a differing sha is refused by name. */
export function mocksProblems(mocks: Mock[], rec: PortRecord): string[] {
  const out: string[] = [];
  for (const m of mocks) {
    const f = rec.files.find((x) => x.role === m.role);
    if (!f) out.push(`unknown role ${m.role}`);
    else if (f.sha256 !== m.sha256) out.push(`role ${m.role} sha ${m.sha256.slice(0, 12)} differs from the record ${f.sha256.slice(0, 12)}`);
  }
  return out;
}

const stOf = (E: Engine, t: number) => { const dz = E.dzAt(t); return { dz, g: dz + 0.6, disc: 1, plinth: 1, lot: 1, ctx: 1, fill: 0.22 }; };
/** One scene frame of the repo engine, in the generator's form. */
export function sceneFrame(c: string, E: Engine, k: number, t: number, whole: boolean): SceneFrame {
  const th = E.thetaAt(t), cam = E.camAt(t), pcs = E.piecesAt(t), svg = E.modelSVG(th, stOf(E, t), pcs);
  const n = [th, cam.s, cam.fy, cam.ts[0], cam.ts[1], cam.py];
  if (whole) return { c, k, t, n, o: E.optionAt(t), p: [pcs.length, shaOf(pcs)], g: [sha(svg), Buffer.byteLength(svg)] };
  return { c, k, t, h: shaOf([n, sha(svg), Buffer.byteLength(svg)]) };
}
/** The first piece whose canonical JSON differs between two piece lists (for a readable failure). */
export const firstDiff = (a: { id?: string }[], b: { id?: string }[]): string => {
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (canon(a[i]) !== canon(b[i])) return `piece ${i} (${a[i]?.id ?? b[i]?.id ?? '?'})`;
  return 'none';
};

/** The join (plan 3.6, F-1): the EngineConfig the Build it glue makes from compile(); typed, so a compile shape that stops fitting fails the typecheck. */
export function joinConfig(P: Sections, body: Record<string, string[]>): EngineConfig {
  const r = P.compile(), K = r.K, L0 = K.lot, mg = K.plinth;
  const fpb = K.pieces.filter((p: { face?: string }) => !p.face) as { b: number[] }[];
  const piv = [(Math.min(...fpb.map((p) => p.b[0])) + Math.max(...fpb.map((p) => p.b[1]))) / 2, (Math.min(...fpb.map((p) => p.b[2])) + Math.max(...fpb.map((p) => p.b[3]))) / 2];
  return { piv, garden: 'back', lot: { w: L0.w, d: L0.d }, plinth: [-mg[0], L0.w + mg[1], -mg[2], L0.d + mg[3]], trees: [], materials: Object.assign({}, body, P.MAT), skins: r.skins, rows: (S) => { S[0] = { pieces: [] }; S[1] = { pieces: K.pieces }; } };
}

describe('engine parity frames (task-562, PLAN-562-v4 3.6)', () => {
  it('ENGINE_NUMBERS holds no undefined, NaN or Infinity', () => {
    const bad: string[] = [];
    const walk = (v: unknown, p: string): void => {
      if (v === undefined || (typeof v === 'number' && !Number.isFinite(v))) bad.push(p);
      else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${p}.${k}`);
    };
    walk(ENGINE_NUMBERS, 'ENGINE_NUMBERS');
    expect(bad).toEqual([]);
    expect(bad.length === 0 && [NaN].some((x) => !Number.isFinite(x))).toBe(true);
  });

  it('the scene frames name the record roles engine, motion and settings, and a wrong sha or an unknown role is refused', () => {
    const file = readJson<SceneFile>(path.join(FIX, 'scene.parity.json'));
    need(file, ['schema', 'mocks', 'inputs', 'consts', 'frames'], 'scene.parity.json');
    const rec = record();
    expect(file.mocks.map((m) => m.role)).toEqual(['engine', 'motion', 'settings']);
    expect(mocksProblems(file.mocks, rec)).toEqual([]);
    expect(mocksProblems([{ role: 'engine', sha256: '0'.repeat(64) }], rec)).toEqual(['role engine sha 000000000000 differs from the record 28f5dab513a0']);
    expect(mocksProblems([{ role: 'scene', sha256: '0'.repeat(64) }], rec)).toEqual(['unknown role scene']);
  });

  it('the repo engine equals the scene frames of the six instance configurations', () => {
    const file = readJson<SceneFile>(path.join(FIX, 'scene.parity.json'));
    const got: SceneFrame[] = [];
    for (const { c, cfg, setup } of file.inputs.configs) {
      const E = makeEngine(cfg);
      if (setup?.corner) E.setCorner(true);
      if (setup?.lane === false) E.setLane(false);
      const each = E.scope().BUILD_TIMING.options.each;
      expect({ c, city: shaOf(E.cityLayer()), land: [1, 2, 3, 4, 5, 6, 7, 8].map((k) => E.landAt(k)), marks: E.marks() }).toEqual({ c, ...file.consts[c] });
      const whole = c === 'back' || c === 'front';
      for (const k of whole ? [1, 2, 3, 4, 5, 6, 7, 8] : [1, 8]) for (const t of [E.turnStart(k), E.turnStart(k) + each / 2, E.turnStart(k) + each - 16]) got.push(sceneFrame(c, E, k, t, whole));
    }
    const want = file.frames.filter((f) => f.c !== 'join');
    expect(want).toHaveLength(72);
    got.forEach((g, i) => expect(g).toEqual(want[i]));
  });

  it('a planted change is caught: a piece moved by 1e-9 names its piece, one SVG character changes the sha', () => {
    const E = makeEngine({});
    const t = E.turnStart(3) + 3000, pcs = E.piecesAt(t), j = pcs.length - 1;
    const moved = JSON.parse(JSON.stringify(pcs)) as typeof pcs;
    moved[j].b[0] += 1e-9;
    expect(shaOf(moved)).not.toBe(shaOf(pcs));
    expect(firstDiff(pcs, moved)).toBe(`piece ${j} (${pcs[j].id})`);
    const svg = E.modelSVG(E.thetaAt(t), stOf(E, t), pcs);
    const svg2 = svg.slice(0, 100) + (svg[100] === 'x' ? 'y' : 'x') + svg.slice(101);
    expect(sha(svg2)).not.toBe(sha(svg));
  });

  describe('sections (T2, C2)', () => {
    const file = readJson<SectionsFile>(path.join(FIX, 'sections.parity.json'));
    const inp = file.inputs;
    const c = { x: (u: number): number => inp.origin[0] + u, y: (v: number): number => inp.origin[1] + v };

    it('the sections frames name the record roles sections, sections-ext, splice and settings', () => {
      need(file, ['schema', 'mocks', 'inputs', 'frames'], 'sections.parity.json');
      expect(file.mocks.map((m) => m.role)).toEqual(['sections', 'sections-ext', 'splice', 'settings']);
      expect(mocksProblems(file.mocks, record())).toEqual([]);
    });

    it('every part, each with every material where it takes one, and compile for metal and brick equal the frames', () => {
      const P = makeSections(inp.concept), got: Record<string, unknown>[] = [];
      for (const [p, o] of inp.free) { const r = P.parts[p](o, c, undefined, 0); got.push({ p, m: null, n: r.pieces.length, h: shaOf(r) }); }
      for (const [p, o] of inp.withMat) for (const m of inp.materials) { const r = P.parts[p](o, c, m, 0); got.push({ p, m, n: r.pieces.length, h: shaOf(r) }); }
      for (const m of ['metal', 'brick']) {
        const r = makeSections({ ...inp.concept, material: m }).compile(), K = r.K;
        got.push({ compile: m, lot: K.lot, plinth: K.plinth, setbacks: K.setbacks, key: K.key, pieces: shaOf(K.pieces), rooms: shaOf(K.rooms), rooms2: shaOf(K.rooms2), skins: shaOf(r.skins), used: r.used });
      }
      const want = file.frames.filter((f) => !('refusal' in f));
      expect(want).toHaveLength(92);
      got.forEach((g, i) => expect(g).toEqual(want[i]));
    });

    it('the two named refusals: a missing number and an unknown part', () => {
      const ref = file.frames.filter((f) => 'refusal' in f) as { refusal: string; message: string }[];
      expect(ref.map((r) => r.refusal)).toEqual(['number', 'part']);
      expect(() => makeSections({ ...inp.concept, parts: [['wall', { id: 'x', u: [0, 'NOPE'], v: [0, 1000], z: [0, 1000] }]] }).compile()).toThrow(ref[0].message);
      expect(() => makeSections({ ...inp.concept, parts: [['nope', {}]] }).compile()).toThrow(ref[1].message);
    });

    it('a planted change is caught: one skin course changed in a copied part return changes its sha', () => {
      const P = makeSections(inp.concept), r = P.parts.wall(inp.withMat[0][1], c, 'brick', 0);
      const planted = JSON.parse(JSON.stringify(r)) as typeof r;
      planted.skins[0][1].brick.course += 0.01;
      expect(shaOf(planted)).not.toBe(shaOf(r));
    });

    it('the join: compile of the synthetic concept (metal) through the Build it glue equals the three join scene frames', () => {
      const scene = readJson<SceneFile>(path.join(FIX, 'scene.parity.json'));
      const E = makeEngine(joinConfig(makeSections(inp.concept), inp.joinMaterials));
      const each = E.scope().BUILD_TIMING.options.each;
      expect({ city: shaOf(E.cityLayer()), land: [E.landAt(1)], marks: E.marks() }).toEqual(scene.consts.join);
      const got = [E.turnStart(1), E.turnStart(1) + each / 2, E.turnStart(1) + each - 16].map((t) => sceneFrame('join', E, 1, t, true));
      expect(got).toEqual(scene.frames.filter((f) => f.c === 'join'));
    });
  });

  describe('fit frames: internal consistency with the written fit spec (no mock fit function, F5); inline rule sets, spec id checked (T3, C3)', () => {
    type Patch = [(string | number)[], unknown] | null;
    type FitFrame = { id: string; rules: Patch; maxBuild: Patch; concept: Patch; expect: unknown };
    type FitFile = { schema: string; mock: null; spec: string; claim: string; rules: FitRules[]; maxBuild: MaxBuild[]; concept: FitConcept; frames: FitFrame[] };
    /** A fit frames file is refused unless it carries the spec id and the inline rule sets (the fit has no mock to name). */
    const fitFileProblems = (o: Partial<FitFile>): string[] => [!o.spec ? 'no spec id' : '', !Array.isArray(o.rules) || o.rules.length === 0 ? 'no inline rule sets' : ''].filter(Boolean);
    const live = (v: unknown): unknown => (v === 'NaN' ? NaN : v === 'Infinity' ? Infinity : v);
    const patch = <T>(base: T, p: Patch): T => {
      const x = JSON.parse(JSON.stringify(base)) as Record<string | number, unknown>;
      if (p) { let t = x; const path = p[0]; for (let i = 0; i < path.length - 1; i++) t = t[path[i]] as Record<string | number, unknown>; if (p[1] === '__delete') delete t[path[path.length - 1]]; else t[path[path.length - 1]] = live(p[1]); }
      return x as T;
    };
    const run = (c: FitConcept, m: MaxBuild, r: FitRules): unknown => { try { return conceptFit(c, m, r); } catch (e) { return { error: (e as Error).message }; } };
    const file = readJson<FitFile>(path.join(FIX, 'fit.parity.json'));

    it('the fit frames carry the spec id and inline rule sets, name no mock, and a file without them is refused', () => {
      expect(fitFileProblems(file)).toEqual([]);
      expect(file.mock).toBeNull();
      expect(file.spec).toBe('PLAN-562 3.5 conceptFit, RR-1274');
      expect(fitFileProblems({ ...file, spec: '' })).toEqual(['no spec id']);
      expect(fitFileProblems({ ...file, rules: [] })).toEqual(['no inline rule sets']);
    });

    it('conceptFit equals every fit frame (each rule key at, below and above its value; basis flat and pitched; every refusal)', () => {
      expect(file.frames.length).toBeGreaterThanOrEqual(57);
      for (const fr of file.frames) expect({ id: fr.id, got: run(patch(file.concept, fr.concept), patch(file.maxBuild[0], fr.maxBuild), patch(file.rules[0], fr.rules)) }).toEqual({ id: fr.id, got: fr.expect });
    });

    it('planted: an unruled set that returned a number, and a basis figure of null, NaN, 0 or below, are caught as evaluated false, never 0 or NaN', () => {
      const r = file.rules[0], m = file.maxBuild[0], c = file.concept;
      expect(conceptFit(c, m, { ...r, status: 'unruled' })).toEqual({ evaluated: false });
      for (const v of [null, NaN, 0, -1]) expect(conceptFit(c, { ...m, gfa_max_m2: v }, r)).toEqual({ evaluated: false });
      expect(() => conceptFit({ ...c, elements: { ...c.elements, chimney: 1 } as FitConcept['elements'] }, m, r)).toThrow('fit: no rule for element chimney');
    });

    it('the shipped rules file: unruled exactly while a value is null, every element key present, and the fit returns exactly evaluated false', () => {
      const rules = shippedRules as FitRules;
      const nulls = rules.body.basis === null || rules.body.targetShare === null || ELEMENT_KEYS.some((k) => Object.values(rules.elements[k]).some((v) => v === null));
      expect(rules.status === 'unruled').toBe(nulls);
      expect(Object.keys(rules.elements).sort()).toEqual([...ELEMENT_KEYS].sort());
      expect(conceptFit(file.concept, file.maxBuild[0], rules)).toEqual({ evaluated: false });
    });

    it('the content key the bubble binds evaluated false to holds Not yet evaluated (task-568 binds it)', () => {
      const detail = readJson<{ content: Record<string, string> }>(path.resolve(__dirname, '../src/generated/surfaces/mobile_parcel_detail.json'));
      expect(detail.content['build.not_evaluated']).toBe('Not yet evaluated');
    });
  });
  describe('motion frames: the ported motion rules and size table equal the pinned motion file (task-563, PLAN-563-v4 4.7; T1, C1)', () => {
    type Key = { t: number; th?: number; tl?: number; lz?: number; X?: number; Y?: number };
    type Track = { id: string; opt: Record<string, unknown> & { w: number }; finish?: Record<string, number>; keys: Key[] };
    type MotionFile = { schema: string; mocks: Mock[]; inputs: { sampler: string; tracks: Track[]; rawT: string[]; finish: string[] }; frames: { id: string; v: unknown }[] };
    const CH = ['th', 'tl', 'lz', 'X', 'Y'] as const;
    /** The sampler rule the frames file states in words (inputs.sampler); the generator applies the same rule. */
    const sample = (keys: Key[]) => {
      const end = keys[keys.length - 1].t, S: { t: number; th: number; tl: number; lz: number; X: number; Y: number }[] = [];
      const val = (c: (typeof CH)[number], t: number): number => {
        const P = keys.filter((k) => k[c] !== undefined); if (!P.length) return 0;
        if (t <= P[0].t) return P[0][c] as number; const last = P[P.length - 1]; if (t >= last.t) return last[c] as number;
        let j = 1; while (P[j].t < t) j++; const a = P[j - 1], b = P[j]; return (a[c] as number) + ((b[c] as number) - (a[c] as number)) * (t - a.t) / (b.t - a.t);
      };
      for (let i = 0; i * 1000 / 60 <= end; i++) { const t = i * 1000 / 60; S.push({ t, th: val('th', t), tl: val('tl', t), lz: val('lz', t), X: val('X', t), Y: val('Y', t) }); }
      return S;
    };
    /** Every record of the frames file, computed by the repo's motion instance M and size table Z, in the generator's order. */
    const records = (file: MotionFile, M: ReturnType<typeof makeMotion>, Z: ReturnType<typeof makeSize>): { id: string; v: unknown }[] => {
      const out: { id: string; v: unknown }[] = [], put = (id: string, v: unknown) => out.push({ id, v });
      for (const tr of file.inputs.tracks) {
        const S = sample(tr.keys), opt = JSON.parse(JSON.stringify(tr.opt)) as Record<string, unknown> & { w: number; knots?: string[]; tol?: Record<string, number> };
        put(`${tr.id}.knots`, { h: shaOf(M.knots(S.map((s) => ({ ...s })), opt.knots, opt.tol)) });
        const G = M.govern(S, opt), gEnd = G.moves.length ? G.moves[G.moves.length - 1].b : 0;
        put(`${tr.id}.govern`, { h: shaOf(G.moves), f: G.f, small: G.small.length, end: G.end === undefined ? null : G.end });
        if (file.inputs.rawT.includes(tr.id)) put(`${tr.id}.rawT`, { h: shaOf([0, 1, 2, 3, 4, 5].map((i) => M.rawT(G, (i * gEnd) / 5))) });
        if (file.inputs.finish.includes(tr.id)) put(`${tr.id}.finish`, M.finish(G, tr.finish, opt.w));
        const e2 = G.moves.length ? G.moves[G.moves.length - 1].b : 0, ts = Array.from({ length: 12 }, (_, i) => (i * e2) / 11);
        put(`${tr.id}.at`, { h: shaOf(ts.map((t) => M.at(G, t))), mid: M.at(G, e2 / 2)?.th, end: M.at(G, e2)?.th });
      }
      for (const w of [undefined, 360, 390, 430]) put(`lims.${w}`, { h: shaOf(M.lims(w)) });
      const L390 = M.lims(390), Ls = { th: L390.th, lz: L390.lz, P: L390.P };
      for (const c of ['th', 'lz', 'P'] as const) for (const d of [0, 1, 10, 90, 400]) put(`needT.${c}.${d}`, M.needT(d, Ls[c]));
      for (const c of ['th', 'lz', 'P'] as const) for (const T of [0.1, 0.5, 1, 3]) put(`allow.${c}.${T}`, M.allow(T, Ls[c]));
      for (const d of [-540, -190, -180, 0, 179, 180, 190, 540]) put(`wrap.${d}`, M.wrap(d));
      for (const x of [-0.5, 0, 0.25, 0.5, 1.2]) put(`ease.${x}`, M.ease(x));
      for (const [h, w] of [[740, 360], [740, 390], [769, 375], [770, 374], [844, 390], [899, 430], [900, 360], [932, 390], [932, 430]]) put(`size.${h}.${w}`, { h: shaOf(Z.of(h, w)) });
      for (const h of [769, 770, 900]) put(`cls.${h}`, Z.cls(h));
      return out;
    };
    /** The first governed move whose canonical JSON differs (for a readable failure). */
    const firstMoveDiff = (a: unknown[], b: unknown[]): string => {
      for (let i = 0; i < Math.max(a.length, b.length); i++) if (canon(a[i]) !== canon(b[i])) return `move ${i}`;
      return 'none';
    };
    const file = readJson<MotionFile>(path.join(FIX, 'motion.parity.json'));

    it('the motion frames name the record roles motion and settings; a wrong sha is refused; a file without mocks is refused by name (p4, p6)', () => {
      need(file, ['schema', 'mocks', 'inputs', 'frames'], 'the motion frames');
      expect(file.schema).toBe('engine-parity-motion-v1');
      expect(file.mocks.map((m) => m.role)).toEqual(['motion', 'settings']);
      expect(mocksProblems(file.mocks, record())).toEqual([]);
      expect(mocksProblems([{ role: 'motion', sha256: '0'.repeat(64) }], record())).toEqual(['role motion sha 000000000000 differs from the record e098715e9899']);
      const { mocks: _m, ...noMocks } = file;
      expect(() => need(noMocks, ['schema', 'mocks', 'inputs', 'frames'], 'the motion frames')).toThrow('parity: the motion frames lacks mocks');
    });

    it('the loader track M9 is keyed at the engine resting angles and scales (ENGINE_NUMBERS.BUILD_CAMERA_V4), one move an option from 7000 to the fold', () => {
      const m9 = file.inputs.tracks.find((t) => t.id === 'M9')?.keys ?? [];
      const C = ENGINE_NUMBERS.BUILD_CAMERA_V4, each = ENGINE_NUMBERS.BUILD_TIMING.options.each;
      expect(m9.filter((_, i) => i >= 2 && i % 2 === 0).map((k) => k.th)).toEqual([...C.stops]);
      expect(m9.filter((_, i) => i >= 2 && i % 2 === 0).map((k) => k.lz)).toEqual(C.scales.map((s) => Math.log(s)));
      expect(m9.filter((_, i) => i >= 2 && i % 2 === 0).map((k) => k.t)).toEqual([1, 2, 3, 4, 5, 6, 7, 8].map((k) => ENGINE_NUMBERS.BUILD_TIMING.options.start + (k - 1) * each + each - 400));
      expect(m9[m9.length - 1].t).toBe(34600);
    });

    it('the repo motion rules and size table equal all 93 motion frames', () => {
      expect(file.frames).toHaveLength(93);
      const got = records(file, MOTION, SIZE);
      expect(got.map((g) => g.id)).toEqual(file.frames.map((f) => f.id));
      got.forEach((g, i) => expect(g).toEqual(file.frames[i]));
    });

    it('planted changes are caught: a move end shifted by 1e-9 names move 1 (p1), a turn ceiling of 56 (p2), a knot size of 2.5 (p3), a narrow factor of 0.93 (p5)', () => {
      const m1 = file.inputs.tracks.find((t) => t.id === 'M1') as Track, m4 = file.inputs.tracks.find((t) => t.id === 'M4') as Track;
      const G = MOTION.govern(sample(m1.keys), { ...m1.opt }), moved = JSON.parse(JSON.stringify(G.moves)) as typeof G.moves;
      moved[1].b += 1e-9;
      expect(shaOf(moved)).not.toBe(shaOf(G.moves));
      expect(firstMoveDiff(G.moves, moved)).toBe('move 1');
      const frame = (id: string): unknown => file.frames.find((f) => f.id === id)?.v;
      const p2 = makeMotion({ ...ENGINE_MOTION, turn: 56 }).govern(sample(m1.keys), { ...m1.opt });
      expect({ h: shaOf(p2.moves), f: p2.f, small: p2.small.length, end: p2.end }).not.toEqual(frame('M1.govern'));
      const S4 = sample(m4.keys);
      expect({ h: shaOf(makeMotion({ ...ENGINE_MOTION, knotTurn: 2.5 }).knots(S4.map((s) => ({ ...s })))) }).not.toEqual(frame('M4.knots'));
      expect({ h: shaOf(MOTION.knots(S4.map((s) => ({ ...s })))) }).toEqual(frame('M4.knots'));
      expect({ h: shaOf(makeSize({ ...ENGINE_SIZES, narrow: 0.93 }).of(740, 360)) }).not.toEqual(frame('size.740.360'));
    });
  });
});

// task-574 C3 (MF-161, plan A10, T12-T14): the opening loader engine per lot. loader.parity.json is the v34 page's own LE run per key at storeys 2
// (gen-loader.mjs, scratch only; its sha in the record's generator): the specs after LDR_ROWS, L_NB, the city layer, the marks, glowX and the model at
// the middle of the slots of options 1, 2, 4, 5 and 8. engineFor's engine on each key must equal every hash; the timing must not depend on the key.
type LoaderKey = { corner: boolean; lane: boolean; raw?: string; specs: string; nb: string; nbN: number; city: [string, number]; marks: unknown; land: number[]; glowX: number;
  frames: { k: number; t: number; th: number; p: [number, string]; g: [string, number] }[] };
type LoaderFile = { schema: string; mock: { name: string; bytes: number; sha256: string }; generator: { name: string; sha256: string }; storeys: number; rowsSha: string; keys: LoaderKey[] };
describe('task-574 the loader engine per lot (loader.parity.json)', () => {
  const file = readJson<LoaderFile>(path.join(FIX, 'loader.parity.json'));
  const loaderOf = (E: Engine, corner: boolean): Omit<LoaderKey, 'corner' | 'lane'> => {
    const each = E.scope().BUILD_TIMING.options.each, city = corner ? cityLayerCorner() : E.cityLayer(), nb = loaderNeighbours(corner);
    return { specs: shaOf([0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => { const s = E.specAt(k); return { pieces: s.pieces, out: s.out }; })), nb: shaOf(nb), nbN: nb.length,
      city: [sha(city), Buffer.byteLength(city)], marks: E.marks(), land: [1, 2, 3, 4, 5, 6, 7, 8].map((k) => E.landAt(k)), glowX: glowXOf(corner),
      frames: [1, 2, 4, 5, 8].map((k) => { const t = E.turnStart(k) + each / 2, th = E.thetaAt(t), pcs = E.piecesAt(t), svg = E.modelSVG(th, stOf(E, t), pcs);
        return { k, t, th, p: [pcs.length, shaOf(pcs)] as [number, string], g: [sha(svg), Buffer.byteLength(svg)] as [string, number] }; }) };
  };
  it('T12 engineFor equals the mock LE (loader.parity.json) at the four keys: rows, neighbours, city layer, marks, glowX and the model at options 1, 2, 4, 5 and 8', () => {
    need(file, ['schema', 'mock', 'generator', 'storeys', 'rowsSha', 'keys'], 'loader.parity.json');
    expect(file.storeys).toBe(2);
    expect(shaOf(LOADER_ROWS)).toBe(file.rowsSha);
    expect(file.keys.map((k) => [k.corner, k.lane])).toEqual([[false, false], [false, true], [true, false], [true, true]]);
    // raw (the whole row list after LDR_ROWS) is the generator's record only: the engine does not expose its rows; specs, the rows as the engine plays them, carries the check
    for (const key of file.keys) { const want: Partial<LoaderKey> = { ...key }; delete want.raw; expect({ corner: key.corner, lane: key.lane, ...loaderOf(engineFor(key), key.corner) }).toEqual(want); }
  });
  it('T13 timing is key-independent: marks, landAt and optionAt equal on all four engineFor keys', () => {
    const timing = (E: Engine) => ({ marks: E.marks(), land: [1, 2, 3, 4, 5, 6, 7, 8].map((k) => E.landAt(k)), turns: [1, 2, 3, 4, 5, 6, 7, 8].map((k) => E.turnStart(k)),
      options: Array.from({ length: 80 }, (_, i) => E.optionAt(i * 500)) });
    const keys = file.keys.map(({ corner, lane }) => timing(engineFor({ corner, lane })));
    for (const k of keys) expect(k).toEqual(keys[0]);
  });
  it('T14 engine-port-record names the roles corner and loader with the v34 sha and lines', () => {
    const rec = record() as PortRecord & { generator: string };
    const of = (role: string) => rec.files.find((f) => f.role === role) as (RecordFile & { lines?: string }) | undefined;
    for (const [role, lines] of [['corner', '5302-5497'], ['loader', '3410, 7450-7461, 7752-7762']] as const) {
      expect({ role, name: of(role)?.name, version: of(role)?.version, bytes: of(role)?.bytes, sha256: of(role)?.sha256, lines: of(role)?.lines })
        .toEqual({ role, name: file.mock.name, version: 'v34', bytes: 5143058, sha256: file.mock.sha256, lines });
      expect(of(role)?.portedTo).toEqual(['mobile/src/lib/buildScene.ts', 'mobile/src/constants/buildAnimation.ts']);
    }
    expect(file.mock.sha256.startsWith('156fcf35')).toBe(true);
    expect(rec.generator).toContain(file.generator.sha256);
  });
});
