// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (dated note 2026-11-11, MF-38: single image per option;
//            dated note 2026-12-07, MF-124: the main and concept roles).
//
// MF-124 (task-502; plan fold F11) · regression lock: adding concept sets (RR-0874) must not change what MF-38 returns as the one main image of an
// option. One main image per option at its lowest position; a concept is never the main picture; a blueprint-role set is never returned (it throws).
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { ImageSelectError, selectImage, type ImageSet } from '../../lib/surfaces/report-images/select';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const CFG: Json = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/_schema/report-images.json'), 'utf8'));
const EDGES = { narrow_max: 9, wide_min: 15 };
const FACTS = { storeys: 2, corner: false, frontage_m: 10, lot_size_m2: 300 };
const img = (asset_id: string, position: number): Json => ({ asset_id, alt: `Alt ${asset_id}`, position });

describe('MF-124 regression: the MF-38 main image is unchanged by concept sets', () => {
  it('one main image per option at its lowest position, with concept sets present (concept positions lower)', () => {
    const sets = [
      { rule: null, images: [img('m2', 2), img('m1', 1)] },
      { rule: null, role: 'concept', images: [img('c0', 0)] },
      { rule: { corner: false }, role: 'concept', images: [img('c00', 0)] },
    ] as ImageSet[];
    expect(selectImage(sets, FACTS, EDGES, CFG)?.asset_id).toBe('m1');
  });
  it('a concept is never returned as the main picture, even when only concepts match', () => {
    const sets = [{ rule: { corner: false }, role: 'concept', images: [img('c', 0)] }, { rule: null, role: 'concept', images: [img('cd', 0)] }] as ImageSet[];
    expect(selectImage(sets, FACTS, EDGES, CFG)).toBeNull();
  });
  it('a blueprint-role set throws instead of being returned', () => {
    const sets = [{ rule: null, role: 'blueprint', images: [img('b', 1)] }] as unknown as ImageSet[];
    expect(() => selectImage(sets, FACTS, EDGES, CFG)).toThrow(ImageSelectError);
  });
});
