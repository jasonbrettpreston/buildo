// SPEC LINK: docs/specs/02-web-admin/mcadopt-standard.md (the mock as the standard; section 2 rule 1, the six lots), docs/specs/02-web-admin/
//            135_mcfrontend_decisions_register.md fe.71 (one resolver), docs/specs/03-mobile/99_mobile_state_architecture.md (no store, no mirror)
//
// task-574 (MF-161, plan A16, A20; T21-T23; RR-1040, RR-1344, RR-1346): the mirror test. For each of the six lots of
// src/tests/fixtures/report-lots/six-lots.json the server facts are built from the stored row, and the server and phone readings agree: the picture and
// concept facts select reads (corner and the nearest storeys set), the loader key (the server drawLot, the phone drawLotOf and the engineFor key),
// renoLoaderStoreys, drawLot, the o10 plus-one rule and sceneFactsOf. Mirror relation: picture storeys = clampStoreys(scene storeys) for o9, o11, o12,
// o13; clampStoreys(scene storeys + 1) for o10; o7's picture reads the fitted Back storeys (the one named exception). The phone modules are imported
// through vi.mock path mapping (src/tests/property/buildFrame.property.test.ts:22-24); no DB, no network.
import { describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { clampStoreys, drawLot, lotFactsOf, pictureFactsOf, renoLoaderStoreys, sceneFactsOf } from '@/lib/report-projection/pictures';

vi.mock('@/constants/buildAnimation', async () => import(`${process.cwd()}/mobile/src/constants/buildAnimation.ts`));
vi.mock('@/lib/buildScene', async () => import(`${process.cwd()}/mobile/src/lib/buildScene.ts`));
const PHONE = `${process.cwd()}/mobile/src/`;
type Lot = { corner: boolean; lane: boolean };
const frame = (await import(`${PHONE}lib/buildFrame.ts`)) as { drawLotOf: (l: { corner?: boolean | null; lane?: boolean | null } | null | undefined) => Lot };
const scene = (await import(`${PHONE}lib/buildScene.ts`)) as { engineFor: (l: Lot) => object };

type SixLot = { id: string; mock: { st: string; lot: string; lane: string }; app: { corner: boolean; lane: boolean; storeys: number } };
const SIX = JSON.parse(fs.readFileSync(path.resolve('src/tests/fixtures/report-lots/six-lots.json'), 'utf8')) as { storeys_map: Record<string, number>; lots: SixLot[] };
const NEW_BUILDS = ['o1', 'o2', 'o3', 'o4'];
const RENOS = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
const IDS = [...NEW_BUILDS, ...RENOS];
/** The server facts of a lot from its stored row: the two lot columns, the side storeys of every new build and the entered house storeys (the mock's Storeys). */
const factsOf = (l: SixLot, columns: Record<string, unknown> = { is_corner_lot: l.app.corner, abuts_laneway: l.app.lane }) =>
  pictureFactsOf({ columns }, (k) => (k.endsWith('.side.storeys') ? l.app.storeys : null), IDS, () => null, Number(l.mock.st));

describe('task-574 the six lots: server and phone read the lot alike', () => {
  it('T21 six lots: picture key, concept set, loader key, renoLoaderStoreys, drawLot and the o10 plus-one rule, scene facts agree', () => {
    expect(SIX.lots).toHaveLength(6);
    for (const l of SIX.lots) {
      const facts = factsOf(l), scenes = sceneFactsOf(facts);
      const server = drawLot(lotFactsOf({ is_corner_lot: l.app.corner, abuts_laneway: l.app.lane }));
      const phone = frame.drawLotOf({ corner: l.app.corner, lane: l.app.lane });
      expect({ id: l.id, server, phone }).toEqual({ id: l.id, server: { corner: l.app.corner, lane: l.app.lane }, phone: { corner: l.app.corner, lane: l.app.lane } });
      expect(scene.engineFor(phone)).toBe(scene.engineFor({ corner: l.mock.lot === 'c', lane: l.mock.lane === '1' }));
      expect(l.app.storeys).toBe(SIX.storeys_map[l.mock.st]);
      for (const o of NEW_BUILDS) {
        // the picture and the concept set read corner and the nearest storeys set; the scene draws the same
        expect({ o, corner: facts[o]!.corner, storeys: clampStoreys(facts[o]!.storeys) }).toEqual({ o, corner: scenes[o]!.corner, storeys: scenes[o]!.storeys });
        expect({ o, lane: scenes[o]!.lane }).toEqual({ o, lane: l.app.lane });
      }
      for (const o of RENOS) {
        expect({ o, scene: scenes[o]!.storeys }).toEqual({ o, scene: renoLoaderStoreys(Number(l.mock.st)) });
        if (o === 'o7') continue; // o7's picture reads the fitted Back storeys, the named exception
        const want = o === 'o10' ? clampStoreys(scenes[o]!.storeys! + 1) : clampStoreys(scenes[o]!.storeys);
        expect({ o, picture: facts[o]!.storeys }).toEqual({ o, picture: want });
      }
    }
  });
  it('T22 unknown corner and lane read interior and no lane on server and phone', () => {
    const l = SIX.lots[1]!;
    for (const [corner, lane] of [[null, null], [undefined, undefined], ['yes', 1], [0, 'true']] as const) {
      const scenes = sceneFactsOf(factsOf(l, { is_corner_lot: corner, abuts_laneway: lane }));
      expect(drawLot(lotFactsOf({ is_corner_lot: corner, abuts_laneway: lane }))).toEqual({ corner: false, lane: false });
      expect(frame.drawLotOf(lotFactsOf({ is_corner_lot: corner, abuts_laneway: lane }))).toEqual({ corner: false, lane: false });
      for (const o of IDS) expect({ o, corner: scenes[o]!.corner, lane: scenes[o]!.lane }).toEqual({ o, corner: false, lane: false });
    }
  });
  it('T23 ready, accepted, o5, o6 and lot.laneway unchanged', () => {
    const t = JSON.parse(fs.readFileSync(path.resolve('scripts/surfaces/_schema/report-page.json'), 'utf8')) as { ready: string[]; accepted: string[] };
    expect(t.ready).toEqual(['o1', 'o2', 'o3', 'o4', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13']);
    expect(t.accepted).toEqual([]);
    const lane = JSON.stringify(t).match(/\{"role":"row\.value","brief":"F8"[^}]*\}/)?.[0] ?? '';
    expect(JSON.parse(lane)).toMatchObject({ pending: 'available' });
    expect('field' in JSON.parse(lane)).toBe(false);
  });
});
