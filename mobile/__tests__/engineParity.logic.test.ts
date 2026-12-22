/** @jest-environment node */
// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md (pure logic tests under mobile/__tests__), docs/specs/02-web-admin/mcadopt-standard.md
//            (section 1: the engine core enters once, as the one shared engine; RR-1278, RR-1281, RR-1289)
//
// task-562 (MF-150; PLAN-562-v4 sections 3.6 and 5, T1): the engine parity frames. Each frames file names the pinned mock files it was made from by
// role and sha256; every role must match its entry in mobile/src/constants/engine-port-record.json. The repo engine is run on each frame's inputs:
// scalars compare exactly, lists and strings by the sha256 of canonical JSON (NaN, Infinity and undefined kept as strings), SVG also by byte length.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ENGINE_NUMBERS } from '../src/constants/buildAnimation';
import { makeEngine, type Engine, type EngineConfig } from '../src/lib/buildScene';

type Mock = { role: string; sha256: string };
type RecordFile = { role: string; name: string; version: string; bytes: number; sha256: string; portedTo: string[]; scope: string };
type PortRecord = { schema: string; files: RecordFile[] };
type SceneFrame = { c: string; k: number; t: number; n?: number[]; o?: number; p?: [number, string]; g?: [string, number]; h?: string };
type SceneFile = { schema: string; mocks: Mock[]; inputs: { configs: { c: string; cfg: EngineConfig; setup?: { corner?: boolean; lane?: boolean } }[] }; consts: Record<string, { city: string; land: number[]; marks: unknown }>; frames: SceneFrame[] };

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
});
