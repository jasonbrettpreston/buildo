// SPEC LINK: docs/specs/02-web-admin/128_surface_standard_policy.md Rule 20 (binding: every displayed field's `source` is in the
//            closed set; the set is in a protected file; the lock has a RED fixture: a node with an invented field),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-18 (the lock) and FE-27 (`parcels`),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.1 (the binding rule and its 2026-11-06 dated note).
//
// MF-10 · McFrontend queue · lane E. The FE-18 lock: the report declaration binds only to the closed set in
// scripts/surfaces/_schema/binding-sources.json. Every check is proven RED on a mutated copy of the real inputs (an invented
// field, a retired source form, a sixth source, a member that does not resolve) and GREEN on the committed tree. No DB, no network.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped .mjs module surface
const ROOT = process.cwd();
const GEN = 'scripts/analysis/report-schema.mjs';
const BINDING = 'scripts/surfaces/_schema/binding-sources.json';
const RS: Json = await import(pathToFileURL(path.join(ROOT, GEN)).href).catch((err: unknown) => ({ importError: String(err) }));
const readJson = (rel: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const fresh = (): Json => structuredClone(RS.loadInputs(ROOT));
const gate = (inputs: Json, id: string): Json => {
  const g = RS.evaluate(inputs).gates.find((x: Json) => x.id === id);
  if (!g) throw new Error(`no gate ${id}`);
  return g;
};
const allFields = (inputs: Json): Json[] => inputs.decl.sections.flatMap((s: Json) => s.fields);
const aField = (inputs: Json, kind: string): Json => {
  const f = allFields(inputs).find((x) => String(x.source).startsWith(`${kind}:`));
  if (!f) throw new Error(`no field bound to ${kind}`);
  return f;
};

// The retired source form, built so this file itself holds no hit for the scan below.
const RETIRED = new RegExp(['line', 'age'].join(''), 'i');
export const scanRetired = (text: string): boolean => RETIRED.test(text);
const SEED_SIDE = [
  'scripts/surfaces/_schema/seed-report-v2.mjs',
  'scripts/surfaces/_schema/report-v2.decl.json',
  'scripts/surfaces/_schema/report-v2.decl.schema.json',
  'scripts/surfaces/_schema/report-presentation.json',
  'scripts/surfaces/_schema/report-v2.rulings.json',
  'scripts/analysis/report-schema.mjs',
];

describe('FE-18 / Rule 20: the closed binding set (binding-sources.json)', () => {
  // task-484 (MF-106, the footer date commit, dated 2026-12-01; RR-0661 Q2, RR-0664; register row FE-64): bylaw_resolution_lots joins (the footer's Data as of
  // date); prior pin: the seven sources below without it.
  // task-500 (MF-110 commit 3, dated 2026-12-04; RR-0667 "ASK 1 approved."): coa_neighbours joins (the neighbours answer; its contract
  // coa-neighbours-contract.json, lock report-neighbours-source.logic.test.ts); prior pin: the eight sources below without it.
  // task-518 (MF-121 commit 1a, dated 2026-12-07; RR-0866, RR-0867 item 1): neighbourhoods joins (the About this lot Neighbourhood row, the lot's stored
  // neighbourhood name; lock report-neighbourhood-source.logic.test.ts); prior pin: the nine sources below without it. A pin update, not red at the parent
  // on its own (the new lock carries the red-first proof).
  // task-520 (MF-125 C1, dated 2026-12-11; RR-1068): bylaw_results joins (Sides on the Option 1 and 2 faces and the By-laws that apply list, the lot's stored
  // by-law results; lock report-bylaw-results-source.logic.test.ts); prior pin: the ten sources below without it.
  it('names exactly the eleven sources: catalogue, content, user_input, ad_slot, external_embed, parcels, contract, bylaw_resolution_lots, coa_neighbours, neighbourhoods, bylaw_results (FE-18, FE-21, FE-23, FE-27, FE-32, FE-64, FE-68)', () => {
    const bs = readJson(BINDING);
    // MF-37 (FE-32): contract joins the set; RS-1 refuses it for REPORT fields (contract-binding.logic.test.ts).
    expect(Object.keys(bs.sources).sort()).toEqual(['ad_slot', 'bylaw_resolution_lots', 'bylaw_results', 'catalogue', 'coa_neighbours', 'content', 'contract', 'external_embed', 'neighbourhoods', 'parcels', 'user_input']);
  });
  it('the committed declaration binds every field and card to a source in the set, and RS-1 is green', () => {
    expect(RS.importError).toBeUndefined();
    const inp = fresh();
    const kinds = Object.keys(readJson(BINDING).sources);
    for (const f of allFields(inp)) expect(kinds, f.path).toContain(String(f.source).split(':')[0]);
    for (const c of inp.decl.cards) expect(kinds, `card ${c.code}`).toContain(String(c.source).split(':')[0]);
    expect(gate(inp, 'RS-1').failing).toEqual([]);
  });
});

describe('Rule 20 RED fixture: an invented field fails (both directions)', () => {
  it('FAILs a field whose catalogue row does not exist (invented field)', () => {
    const inp = fresh();
    aField(inp, 'catalogue').source = 'catalogue:not_a_row';
    const g = gate(inp, 'RS-1');
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('not_a_row');
  });
  it('FAILs a field with no source at all (a node with an invented field)', () => {
    const inp = fresh();
    const f = structuredClone(aField(inp, 'content'));
    f.path = 'scenarios.cards[].invented_field';
    f.name = 'invented_field';
    delete f.source;
    inp.decl.sections[0].fields.push(f);
    expect(gate(inp, 'RS-1').state).toBe('FAIL');
  });
  it('FAILs a retired source form (the old engine list)', () => {
    const inp = fresh();
    aField(inp, 'content').source = `${['line', 'age'].join('')}:main_gfa_sqm`;
    expect(gate(inp, 'RS-1').failing.join('\n')).toContain('closed set');
  });
  it('FAILs a pending source (a field with no source is refused, never pended)', () => {
    const inp = fresh();
    aField(inp, 'content').source = 'pending:spec_owed:N11';
    expect(gate(inp, 'RS-5').state).toBe('FAIL');
  });
  it('FAILs a sixth, unlisted source name', () => {
    const inp = fresh();
    aField(inp, 'content').source = 'sixth_source:anything';
    expect(gate(inp, 'RS-1').failing.join('\n')).toContain('sixth_source');
  });
  it('FAILs a content key that is not in the registry, and a parcels column that is not a migration column', () => {
    const inp = fresh();
    aField(inp, 'content').source = 'content:no_such_key';
    expect(gate(inp, 'RS-1').failing.join('\n')).toContain('no_such_key');
    const inp2 = fresh();
    aField(inp2, 'parcels').source = 'parcels:no_such_column';
    expect(gate(inp2, 'RS-1').failing.join('\n') + gate(inp2, 'RS-3').failing.join('\n')).toContain('no_such_column');
  });
  // MF-19 (OUTPUT fold RG-1): the user_input contract landed (scripts/surfaces/_schema/lot-size-entry-contract.json), so its members resolve against
  // the contract's members; external_embed keeps the no-file case.
  it('user_input: lot_area and entered_at are GREEN, an unknown member FAILs, and with no contract file every member FAILs (RS-1 contract_id)', () => {
    for (const m of ['lot_area', 'entered_at']) {
      const ok = fresh();
      aField(ok, 'content').source = `user_input:${m}`;
      expect(gate(ok, 'RS-1').failing.join('\n'), m).not.toContain(`user_input:${m}`);
    }
    const bad = fresh();
    aField(bad, 'content').source = 'user_input:some_id';
    expect(gate(bad, 'RS-1').failing.join('\n')).toContain('user_input:some_id is not a member of the input contract');
    const none = fresh();
    none.bindingSources.sources.user_input.file = null;
    none.inputContract = null;
    aField(none, 'content').source = 'user_input:lot_area';
    expect(gate(none, 'RS-1').failing.join('\n')).toContain('the user_input contract has not landed');
  });
  it('FAILs external_embed members until their contract file exists', () => {
    for (const kind of ['external_embed']) {
      const inp = fresh();
      aField(inp, 'content').source = `${kind}:some_id`;
      expect(gate(inp, 'RS-1').failing.join('\n'), kind).toContain(kind);
    }
  });
  // MF-20 (FE-23): the ad contract landed, so an ad_slot member resolves against its slot ids; an unknown id is still RED (the old loop assertion, kept for ad_slot as an unknown id).
  it('ad_slot: an id in the ad contract is GREEN, an unknown id FAILs (RS-1 contract_id)', () => {
    const ok = fresh();
    aField(ok, 'content').source = 'ad_slot:detail_footer';
    expect(gate(ok, 'RS-1').failing.join('\n')).not.toContain('ad_slot');
    const bad = fresh();
    aField(bad, 'content').source = 'ad_slot:not_a_slot';
    expect(gate(bad, 'RS-1').failing.join('\n')).toContain('ad_slot');
    const none = fresh();
    none.bindingSources.sources.ad_slot.file = null;
    aField(none, 'content').source = 'ad_slot:detail_footer';
    expect(gate(none, 'RS-1').failing.join('\n')).toContain('ad_slot');
  });
  it('catalogue_field is not a binding source kind: a decl field cannot use it (RS-1)', () => {
    const inp = fresh();
    aField(inp, 'content').source = 'catalogue_field:building_type';
    expect(gate(inp, 'RS-1').failing.join('\n')).toContain('catalogue_field');
  });
  it('FAILs a parcels path that is not on the S-001 consumer whitelist (RS-2)', () => {
    const inp = fresh();
    const f = aField(inp, 'parcels');
    f.path = 'parcel.secret.lot_size_sqm';
    f.name = 'lot_size_sqm';
    expect(gate(inp, 'RS-2').state).toBe('FAIL');
  });
  it('is GREEN on the unmutated copy (the other direction)', () => {
    const inp = fresh();
    for (const id of ['RS-1', 'RS-2', 'RS-3', 'RS-5']) expect(gate(inp, id).state, id).toBe('PASS');
  });
});

describe('MF-10 done-condition: zero retired-source (old engine list) references in the seed-side files', () => {
  it('the scan finds none in the committed seed, declaration, schema, registry, rulings and checker', () => {
    for (const rel of SEED_SIDE) expect(scanRetired(read(rel)), rel).toBe(false);
  });
  it('the scan itself fires on a mutated copy (RED direction)', () => {
    for (const rel of SEED_SIDE) expect(scanRetired(`${read(rel)}\nsource: ${['line', 'age'].join('')}:x`), rel).toBe(true);
  });
});
