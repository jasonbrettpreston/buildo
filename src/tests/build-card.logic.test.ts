// 🔗 SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-35 (the REPORT loading state "What we checked")
// 🔗 SPEC LINK: docs/specs/00_engineering_standards.md §5 (testing)
//
// task-481 A3 (MF-109; RR-0579, MD:2992; PLAN-481-v3 section 5): the by-law card's data. K1 every pair exists, with that title, in
// docs/reference/bylaw-provisions.json (a planted wrong id fails); K2 14 roll and 4 settle, in the demo's order (what-we-checked-demo.html:318-322);
// K3 a pair holds only an id and a title, never a lot value.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { BUILD_CARD_ROLL, BUILD_CARD_SETTLED, type BuildCardPair } from '@/lib/parcels/build-card';

type Row = { article: string; article_title: string };
const ROWS = (JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../docs/reference/bylaw-provisions.json'), 'utf8')) as { rows: Row[] }).rows;
const inProvisions = (p: BuildCardPair): boolean => ROWS.some((r) => r.article === p.id && r.article_title === p.title);

describe('task-481 A3 the by-law card data (build-card.ts)', () => {
  it('K1 every pair exists, with that title, in docs/reference/bylaw-provisions.json', () => {
    expect([...BUILD_CARD_ROLL, ...BUILD_CARD_SETTLED].filter((p) => !inProvisions(p))).toEqual([]);
  });
  it('K1 lock, the other way: a planted wrong id, or a right id with a wrong title, is not found', () => {
    expect(inProvisions({ id: '10.20.40.99', title: 'Height' })).toBe(false);
    expect(inProvisions({ id: '10.20.40.10', title: 'Lot Area' })).toBe(false);
  });
  it('K2 14 roll and 4 settle, in the demo order (DEMO:320-322)', () => {
    expect(BUILD_CARD_ROLL.map((p) => `${p.id}|${p.title}`)).toEqual(['10.20.30.10|Lot Area', '150.8.60.20|Setbacks', '10.20.40.20|Building Length', '150.7.60.40|Height', '10.20.30.20|Lot Frontage', '150.7.60.50|Floor Area',
      '150.8.60.50|Floor Area', '150.8.60.40|Height', '150.7.60.70|Lot Coverage', '10.20.40.40|Floor Area', '150.8.60.70|Lot Coverage', '150.7.60.20|Setbacks', '10.20.30.40|Lot Coverage', '10.20.40.20|Building Length']);
    expect(BUILD_CARD_SETTLED.map((p) => `${p.id}|${p.title}`)).toEqual(['10.20.40.10|Height', '10.20.40.70|Setbacks', '10.20.30.40|Lot Coverage', '10.20.40.30|Building Depth']);
  });
  it('K3 a pair holds only an id and a title, never a lot value', () => {
    for (const p of [...BUILD_CARD_ROLL, ...BUILD_CARD_SETTLED]) expect(Object.keys(p).sort()).toEqual(['id', 'title']);
  });
});
