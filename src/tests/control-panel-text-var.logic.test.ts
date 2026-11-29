// SPEC LINK: docs/specs/02-web-admin/86_control_panel.md §5 (dated note 2026-11-26, the text kind of setting; task-71, MF-87)
//            docs/specs/02-web-admin/20_stripe_web_checkout.md §2 (dated note 2026-11-26: the ids are saved in the admin page)
//
// task-71 (McWeb card 6, RR-0529 1a 2a 3a 4a) · the text kind of admin setting: the two MaxBLD Stripe price ids and the portal id.
// This file locks (plan PLAN-71-v2 section 5):
//   T1 the data file src/lib/admin/text-settings.json: every key has an anchored pattern that compiles, is inserted by a migration as a JSON
//      string, and is absent from the seed (the seed's kinds are closed);
//   T2 applyConfigUpdate accepts a well-formed id (trimmed), accepts '' (the unset state), and refuses a secret key, a signing secret, a product id,
//      an inner space, a 65-character value and a missing key row, each before any UPDATE, each as ConfigValueRefusedError carrying the key;
//   T3 the price-to-product map is written in the same transaction (RR-0529 item 2), read FOR UPDATE before the first write;
//   T7 the reader lock both ways: every value a pattern accepts passes its reader (parcel-plans.ts:27, parcel-checkout.ts:295); ^.*$ is red.
//   task-466 (MF-86 D-3 c, PLAN-466-v1 section 5 T2): the group has five keys, the two plan amounts added; an amount is refused without its plan's
//      price id (stored or in the same save); a blank amount is a clear; an id-only save with no amount rows is accepted; an id change while an
//      amount is stored, without the amount, is refused; a fast-check property on the amount parse and format (src/lib/stripe/parcel-plans.ts):
//      a valid amount round-trips, a malformed one gives nothing; "9.9", "9.999" and "$9.99" are refused.
// Fake ids and test amounts only (never the operator's).
import { describe, expect, it, vi } from 'vitest';
import fc from 'fast-check';
import * as fs from 'node:fs';
import * as path from 'node:path';
import TEXT_SETTINGS from '@/lib/admin/text-settings.json';
import {
  applyConfigUpdate,
  checkTextSetting,
  ConfigValueRefusedError,
  LogicVariableUpdateSchema,
  TEXT_SETTING_KEYS,
} from '@/lib/admin/control-panel';
import { readPlanPriceIds, readPlanDisplayPrices, formatPlanAmount, planAmountCents, PLAN_PRICE_KEYS, PLAN_AMOUNT_KEYS } from '@/lib/stripe/parcel-plans';
import { PORTAL_CONFIGURATION_KEY } from '@/lib/stripe/parcel-checkout';

const REPO_ROOT = path.resolve(__dirname, '..', '..');
const seed = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'scripts', 'seeds', 'logic_variables.json'), 'utf-8')) as Record<string, unknown>;
const migrationsText = fs
  .readdirSync(path.join(REPO_ROOT, 'migrations'))
  .filter((f) => f.endsWith('.sql'))
  .map((f) => fs.readFileSync(path.join(REPO_ROOT, 'migrations', f), 'utf-8'))
  .join('\n');

type TextKeyDecl = { pattern: string; expected: string; map_product?: string; amount_of?: string };
const KEYS = TEXT_SETTINGS.keys as Record<string, TextKeyDecl>;
const BASIC = PLAN_PRICE_KEYS.basic;
const PRO = PLAN_PRICE_KEYS.pro;
const PORTAL = PORTAL_CONFIGURATION_KEY;
const MAP = 'stripe_price_product_map';
const AMT_BASIC = PLAN_AMOUNT_KEYS.basic;
const AMT_PRO = PLAN_AMOUNT_KEYS.pro;
const ID_KEYS = [BASIC, PRO, PORTAL];
const AMOUNT_KEYS = [AMT_BASIC, AMT_PRO];

/**
 * A pg-pool stand-in that answers by SQL against an in-memory logic_variables table, so the lock read sees rows (the plain fakePool of
 * control-panel-string-var.logic.test.ts answers rowCount 0 to everything, which would look like a missing row on every save).
 */
function scriptedPool(initial: Record<string, unknown>) {
  const state: Record<string, unknown> = JSON.parse(JSON.stringify(initial));
  const calls: Array<{ sql: string; params: unknown[] }> = [];
  const query = vi.fn(async (sql: string, params: unknown[] = []) => {
    calls.push({ sql, params });
    const s = sql.replace(/\s+/g, ' ').trim();
    if (/^SELECT variable_key, variable_value_json FROM logic_variables WHERE variable_key = ANY/.test(s) && /FOR UPDATE$/.test(s)) {
      const keys = params[0] as string[];
      return { rowCount: 0, rows: keys.filter((k) => k in state).sort().map((k) => ({ variable_key: k, variable_value_json: state[k] })) };
    }
    if (/^UPDATE logic_variables SET variable_value = COALESCE/.test(s)) {
      const [key, , text] = params as [string, unknown, string | null];
      if (!(key in state) || JSON.stringify(state[key]) === text) return { rowCount: 0, rows: [] };
      state[key] = text === null ? null : JSON.parse(text);
      return { rowCount: 1, rows: [] };
    }
    if (/^UPDATE logic_variables SET variable_value_json = \$2::jsonb/.test(s)) {
      const [key, text] = params as [string, string];
      if (!(key in state) || JSON.stringify(state[key]) === JSON.stringify(JSON.parse(text))) return { rowCount: 0, rows: [] };
      state[key] = JSON.parse(text);
      return { rowCount: 1, rows: [] };
    }
    return { rowCount: 0, rows: [] };
  });
  const client = { query, release: vi.fn() };
  const pool = { connect: vi.fn(async () => client), query };
  return { pool, calls, state };
}

const sqlOf = (calls: Array<{ sql: string }>) => calls.map((c) => c.sql.replace(/\s+/g, ' ').trim());
const updates = (calls: Array<{ sql: string }>) => sqlOf(calls).filter((s) => s.startsWith('UPDATE '));
const fresh = (): Record<string, unknown> => ({ [BASIC]: '', [PRO]: '', [PORTAL]: '', [MAP]: {} });
const without = (key: string): Record<string, unknown> => {
  const i = fresh();
  delete i[key];
  return i;
};
const save = (pool: unknown, items: Array<{ key: string; jsonValue: string }>) =>
  applyConfigUpdate(pool as never, { logicVariables: items.map((i) => ({ key: i.key, value: null, jsonValue: i.jsonValue })) });

// ─── T1 ──────────────────────────────────────────────────────────────────────
describe('T1 text-settings.json: the declared text keys', () => {
  it('names the group and exactly the five MaxBLD Stripe keys (task-466: the two plan amounts join the three ids)', () => {
    expect(TEXT_SETTINGS.group).toBe('MaxBLD Stripe');
    expect(Object.keys(KEYS).sort()).toEqual([PORTAL, BASIC, PRO, AMT_BASIC, AMT_PRO].sort());
    expect([...TEXT_SETTING_KEYS].sort()).toEqual(Object.keys(KEYS).sort());
  });

  it.each(ID_KEYS)('%s: an anchored pattern that compiles, nothing at 65 characters, a migration JSON string, not in the seed', (key) => {
    const decl = KEYS[key]!;
    expect(decl.pattern.startsWith('^')).toBe(true);
    expect(decl.pattern.endsWith('$')).toBe(true);
    const re = new RegExp(decl.pattern);
    const prefix = key === PORTAL ? 'bpc_' : 'price_';
    expect(re.test(prefix + 'a'.repeat(64 - prefix.length))).toBe(true);
    expect(re.test(prefix + 'a'.repeat(65 - prefix.length))).toBe(false);
    expect(decl.expected.length).toBeGreaterThan(10);
    expect(migrationsText).toContain(`('${key}', 0, '""'::jsonb`);
    expect(key in seed).toBe(false);
  });

  it.each(AMOUNT_KEYS)('%s: an anchored amount pattern, a migration JSON string, not in the seed, no map line', (key) => {
    const decl = KEYS[key]!;
    expect(decl.pattern.startsWith('^')).toBe(true);
    expect(decl.pattern.endsWith('$')).toBe(true);
    expect(decl.expected.length).toBeGreaterThan(10);
    expect(decl.map_product).toBeUndefined();
    expect(migrationsText).toContain(`('${key}', 0, '""'::jsonb`);
    expect(key in seed).toBe(false);
  });

  it('each amount names its own plan price id (amount_of), the same pairs as parcel-plans.ts', () => {
    expect(KEYS[AMT_BASIC]!.amount_of).toBe(BASIC);
    expect(KEYS[AMT_PRO]!.amount_of).toBe(PRO);
    expect(ID_KEYS.map((k) => KEYS[k]!.amount_of)).toEqual([undefined, undefined, undefined]);
  });

  it('the two price keys map to parcel_tool; the portal key writes no map line', () => {
    expect(KEYS[BASIC]!.map_product).toBe('parcel_tool');
    expect(KEYS[PRO]!.map_product).toBe('parcel_tool');
    expect(KEYS[PORTAL]!.map_product).toBeUndefined();
  });
});

// ─── T2 ──────────────────────────────────────────────────────────────────────
describe('T2 checkTextSetting and the string branch of applyConfigUpdate', () => {
  it('checkTextSetting: null for a good id (trimmed) and for the unset state, a reason otherwise', () => {
    expect(checkTextSetting(BASIC, 'price_test123')).toBeNull();
    expect(checkTextSetting(BASIC, 'price_test123 \n')).toBeNull();
    expect(checkTextSetting(BASIC, '')).toBeNull();
    expect(checkTextSetting(PORTAL, 'bpc_test123')).toBeNull();
    expect(checkTextSetting(BASIC, 'prod_test123')).toMatch(/price_/);
    expect(checkTextSetting(PORTAL, 'price_test123')).toMatch(/bpc_/);
    expect(checkTextSetting(BASIC, 7)).toMatch(/text/);
    expect(checkTextSetting('los_base_divisor', 'price_test123')).toMatch(/not a text setting/);
  });

  it('a reason never echoes the value (a pasted secret never reaches a message)', () => {
    expect(checkTextSetting(BASIC, 'sk_test_secretvalue')).not.toContain('secretvalue');
  });

  it('the schema takes an empty string on a text key only', () => {
    expect(LogicVariableUpdateSchema.safeParse({ key: BASIC, value: null, jsonValue: '' }).success).toBe(true);
    expect(LogicVariableUpdateSchema.safeParse({ key: 'pipeline_timezone', jsonValue: '' }).success).toBe(false);
  });

  it("accepts price_test123 on the Basic key and sends '\"price_test123\"'", async () => {
    const { pool, calls } = scriptedPool(fresh());
    await save(pool, [{ key: BASIC, jsonValue: 'price_test123' }]);
    const idUpdate = calls.find((c) => /SET variable_value = COALESCE/.test(c.sql.replace(/\s+/g, ' ')) && c.params[0] === BASIC);
    expect(idUpdate?.params[2]).toBe('"price_test123"');
  });

  it('stores a value with a trailing space and newline trimmed', async () => {
    const { pool, state } = scriptedPool(fresh());
    await save(pool, [{ key: BASIC, jsonValue: 'price_test123 \n' }]);
    expect(state[BASIC]).toBe('price_test123');
  });

  it("accepts '' (the unset state)", async () => {
    const { pool, state, calls } = scriptedPool({ ...fresh(), [BASIC]: 'price_old1', [MAP]: { price_old1: 'parcel_tool' } });
    await save(pool, [{ key: BASIC, jsonValue: '' }]);
    expect(state[BASIC]).toBe('');
    expect(sqlOf(calls)).toContain('COMMIT');
  });

  const bad: Array<[string, string]> = [
    ['a secret key', 'sk_test_x'],
    ['a signing secret', 'whsec_x'],
    ['a product id', 'prod_x'],
    ['an inner space', 'price_ a'],
    ['a 65-character value', 'price_' + 'a'.repeat(59)],
  ];
  it.each(bad)('refuses %s before any UPDATE, as ConfigValueRefusedError carrying the key', async (_label, value) => {
    const { pool, calls } = scriptedPool(fresh());
    const err = await save(pool, [{ key: BASIC, jsonValue: value }]).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ConfigValueRefusedError);
    expect((err as ConfigValueRefusedError).key).toBe(BASIC);
    expect(updates(calls)).toHaveLength(0);
    expect(sqlOf(calls)).not.toContain('COMMIT');
  });

  it('refuses a missing key row before any UPDATE (never a success that writes nothing)', async () => {
    const { pool, calls } = scriptedPool(without(PORTAL));
    const err = await save(pool, [{ key: PORTAL, jsonValue: 'bpc_test1' }]).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ConfigValueRefusedError);
    expect((err as ConfigValueRefusedError).key).toBe(PORTAL);
    expect(updates(calls)).toHaveLength(0);
    expect(sqlOf(calls)).toContain('ROLLBACK');
  });

  it('refuses a non-string value on a text key (a numeric save would null the id)', async () => {
    const { pool, calls } = scriptedPool(fresh());
    const err = await applyConfigUpdate(pool as never, { logicVariables: [{ key: BASIC, value: 5 }] }).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ConfigValueRefusedError);
    expect(updates(calls)).toHaveLength(0);
  });
});

// ─── T3 ──────────────────────────────────────────────────────────────────────
describe('T3 the price-to-product map, in the same transaction', () => {
  it('one BEGIN..COMMIT holds the id UPDATE and the map UPDATE; the map is read FOR UPDATE before the first write', async () => {
    const { pool, calls, state } = scriptedPool({ ...fresh(), [BASIC]: 'price_old1', [MAP]: { price_old1: 'parcel_tool', price_lead1: 'lead_gen' } });
    await save(pool, [{ key: BASIC, jsonValue: 'price_new1' }]);
    const s = sqlOf(calls);
    const begin = s.indexOf('BEGIN');
    const lock = s.findIndex((x) => /FOR UPDATE$/.test(x));
    const firstUpdate = s.findIndex((x) => x.startsWith('UPDATE '));
    const mapUpdate = s.findIndex((x) => /^UPDATE logic_variables SET variable_value_json = \$2::jsonb/.test(x));
    const commit = s.indexOf('COMMIT');
    expect(begin).toBe(0);
    expect(lock).toBeGreaterThan(begin);
    expect(lock).toBeLessThan(firstUpdate);
    expect(mapUpdate).toBeGreaterThan(firstUpdate);
    expect(commit).toBeGreaterThan(mapUpdate);
    expect(s.filter((x) => x === 'BEGIN')).toHaveLength(1);
    expect((calls[lock]!.params[0] as string[]).slice().sort()).toEqual([MAP, PORTAL, BASIC, PRO, AMT_BASIC, AMT_PRO].sort());
    expect(state[MAP]).toEqual({ price_new1: 'parcel_tool', price_lead1: 'lead_gen' });
  });

  it('the first save (old id empty, no map line) commits and writes the map lines', async () => {
    const { pool, calls, state } = scriptedPool(fresh());
    await save(pool, [{ key: BASIC, jsonValue: 'price_b1' }, { key: PRO, jsonValue: 'price_p1' }]);
    expect(sqlOf(calls)).toContain('COMMIT');
    expect(state[MAP]).toEqual({ price_b1: 'parcel_tool', price_p1: 'parcel_tool' });
  });

  it('Basic and Pro swapped in one payload commits; the map keeps both lines', async () => {
    const { pool, calls, state } = scriptedPool({ ...fresh(), [BASIC]: 'price_a1', [PRO]: 'price_b1', [MAP]: { price_a1: 'parcel_tool', price_b1: 'parcel_tool' } });
    await save(pool, [{ key: BASIC, jsonValue: 'price_b1' }, { key: PRO, jsonValue: 'price_a1' }]);
    expect(sqlOf(calls)).toContain('COMMIT');
    expect([state[BASIC], state[PRO]]).toEqual(['price_b1', 'price_a1']);
    expect(state[MAP]).toEqual({ price_a1: 'parcel_tool', price_b1: 'parcel_tool' });
  });

  const rollbacks: Array<[string, Record<string, unknown>, Array<{ key: string; jsonValue: string }>]> = [
    ['the new id already maps to another product', { ...fresh(), [MAP]: { price_lead1: 'lead_gen' } }, [{ key: BASIC, jsonValue: 'price_lead1' }]],
    ['Basic equal to Pro', { ...fresh(), [PRO]: 'price_same1', [MAP]: { price_same1: 'parcel_tool' } }, [{ key: BASIC, jsonValue: 'price_same1' }]],
    ['a missing key row', without(PRO), [{ key: PRO, jsonValue: 'price_p1' }]],
    ['a missing map row', without(MAP), [{ key: BASIC, jsonValue: 'price_b1' }]],
  ];
  it.each(rollbacks)('%s: ROLLBACK and no COMMIT, as ConfigValueRefusedError; the map is never written', async (_label, initial, items) => {
    const { pool, calls } = scriptedPool(initial);
    const err = await save(pool, items).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ConfigValueRefusedError);
    const s = sqlOf(calls);
    expect(s).toContain('ROLLBACK');
    expect(s).not.toContain('COMMIT');
    expect(s.filter((x) => /^UPDATE logic_variables SET variable_value_json = \$2::jsonb/.test(x))).toHaveLength(0);
  });

  it('clearing an id removes its map line', async () => {
    const { pool, state } = scriptedPool({ ...fresh(), [BASIC]: 'price_b1', [PRO]: 'price_p1', [MAP]: { price_b1: 'parcel_tool', price_p1: 'parcel_tool' } });
    await save(pool, [{ key: BASIC, jsonValue: '' }]);
    expect(state[MAP]).toEqual({ price_p1: 'parcel_tool' });
  });

  it('the same save twice changes no row the second time', async () => {
    const { pool } = scriptedPool(fresh());
    const first = await save(pool, [{ key: BASIC, jsonValue: 'price_b1' }]);
    const second = await save(pool, [{ key: BASIC, jsonValue: 'price_b1' }]);
    expect(first).toBe(2);
    expect(second).toBe(0);
  });

  it('a portal-only save writes no map line', async () => {
    const { pool, calls, state } = scriptedPool(fresh());
    await save(pool, [{ key: PORTAL, jsonValue: 'bpc_test1' }]);
    expect(state[PORTAL]).toBe('bpc_test1');
    expect(state[MAP]).toEqual({});
    expect(updates(calls).filter((x) => /SET variable_value_json = \$2::jsonb/.test(x))).toHaveLength(0);
  });
});

// ─── T7 ──────────────────────────────────────────────────────────────────────
const PROBES = ['', 'x', ' price_a1', 'price_', 'price_a1', 'price_A1b2C3', 'prod_a1', 'sk_test_a1', 'whsec_a1', 'bpc_', 'bpc_a1', 'bpc_Z9', 'price_a1 ', 'pbpc_a1', 'xprice_a1'];
/** Every probe the pattern accepts must pass the reader's own test. */
const lockHolds = (pattern: string, readerAccepts: (v: string) => boolean): boolean =>
  PROBES.filter((p) => new RegExp(pattern).test(p)).every(readerAccepts);

async function priceReaderAccepts(v: string): Promise<boolean> {
  const db = { query: async () => ({ rows: [{ variable_key: BASIC, variable_value_json: v }], rowCount: 1 }) };
  return (await readPlanPriceIds(db as never)).basic === v;
}

describe('T7 reader lock, both directions', () => {
  it('every probe a price pattern accepts is read back by readPlanPriceIds (parcel-plans.ts:27)', async () => {
    for (const key of [BASIC, PRO]) {
      const accepted = PROBES.filter((p) => new RegExp(KEYS[key]!.pattern).test(p));
      expect(accepted.length).toBeGreaterThan(0);
      for (const v of accepted) expect(await priceReaderAccepts(v), `${key} ${v}`).toBe(true);
    }
  });

  it('every probe the portal pattern accepts passes the portal check (parcel-checkout.ts:295 startsWith bpc_)', () => {
    const src = fs.readFileSync(path.join(REPO_ROOT, 'src', 'lib', 'stripe', 'parcel-checkout.ts'), 'utf-8');
    expect(src).toContain("configuration.startsWith('bpc_')");
    expect(lockHolds(KEYS[PORTAL]!.pattern, (v) => v.startsWith('bpc_'))).toBe(true);
  });

  it('a planted pattern ^.*$ is red (the lock would catch it)', () => {
    expect(lockHolds('^.*$', (v) => v.startsWith('price_'))).toBe(false);
    expect(lockHolds('^.*$', (v) => v.startsWith('bpc_'))).toBe(false);
  });
});

// ─── task-466 T2: the plan amounts (MF-86 D-3 c) ────────────────────────────
describe('task-466 T2 the plan amount settings', () => {
  const withAmounts = (over: Record<string, unknown> = {}): Record<string, unknown> => ({ ...fresh(), [AMT_BASIC]: '', [AMT_PRO]: '', ...over });

  it.each([['9.9'], ['9.999'], ['$9.99'], ['9'], ['12345.00'], [' 9.99x'], ['-9.99'], ['9,99']])('checkTextSetting refuses %s on an amount key', (v) => {
    expect(checkTextSetting(AMT_BASIC, v)).toMatch(/two decimals/);
  });
  it('checkTextSetting takes 9.99, 14.99, 0.50 and the clear', () => {
    for (const v of ['9.99', '14.99', '0.50', '1234.00', '']) expect(checkTextSetting(AMT_PRO, v), v).toBeNull();
  });

  it('an amount is refused when its plan has no price id (stored or in the same save), before any UPDATE', async () => {
    const { pool, calls } = scriptedPool(withAmounts());
    const err = await save(pool, [{ key: AMT_BASIC, jsonValue: '9.99' }]).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ConfigValueRefusedError);
    expect((err as ConfigValueRefusedError).key).toBe(AMT_BASIC);
    expect((err as ConfigValueRefusedError).reason).toContain(BASIC);
    expect(updates(calls)).toHaveLength(0);
    expect(sqlOf(calls)).not.toContain('COMMIT');
  });

  it('an amount is accepted with the stored id, and with the id carried in the same save', async () => {
    const a = scriptedPool(withAmounts({ [BASIC]: 'price_b1', [MAP]: { price_b1: 'parcel_tool' } }));
    await save(a.pool, [{ key: AMT_BASIC, jsonValue: '9.99' }]);
    expect(a.state[AMT_BASIC]).toBe('9.99');
    const b = scriptedPool(withAmounts());
    await save(b.pool, [{ key: PRO, jsonValue: 'price_p1' }, { key: AMT_PRO, jsonValue: '14.99' }]);
    expect([b.state[PRO], b.state[AMT_PRO]]).toEqual(['price_p1', '14.99']);
  });

  it('a blank amount is a clear and is always allowed, even with no price id', async () => {
    const { pool, state, calls } = scriptedPool(withAmounts({ [AMT_BASIC]: '9.99' }));
    await save(pool, [{ key: AMT_BASIC, jsonValue: '' }]);
    expect(state[AMT_BASIC]).toBe('');
    expect(sqlOf(calls)).toContain('COMMIT');
  });

  it('an id-only save is accepted when the amount rows do not exist yet (task-71 step 4: the ids are pasted before any amount)', async () => {
    const { pool, state, calls } = scriptedPool(fresh());
    await save(pool, [{ key: BASIC, jsonValue: 'price_b1' }, { key: PRO, jsonValue: 'price_p1' }]);
    expect([state[BASIC], state[PRO]]).toEqual(['price_b1', 'price_p1']);
    expect(sqlOf(calls)).toContain('COMMIT');
  });

  it('an id change while an amount is stored, without the amount in the same save, is refused naming the id key', async () => {
    const { pool, calls } = scriptedPool(withAmounts({ [BASIC]: 'price_b1', [AMT_BASIC]: '9.99', [MAP]: { price_b1: 'parcel_tool' } }));
    const err = await save(pool, [{ key: BASIC, jsonValue: 'price_b2' }]).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ConfigValueRefusedError);
    expect((err as ConfigValueRefusedError).key).toBe(BASIC);
    expect((err as ConfigValueRefusedError).reason).toContain(AMT_BASIC);
    expect(updates(calls)).toHaveLength(0);
  });

  it('the same id change carrying the amount again is accepted; re-saving the same id with an amount stored is not an id change', async () => {
    const a = scriptedPool(withAmounts({ [BASIC]: 'price_b1', [AMT_BASIC]: '9.99', [MAP]: { price_b1: 'parcel_tool' } }));
    await save(a.pool, [{ key: BASIC, jsonValue: 'price_b2' }, { key: AMT_BASIC, jsonValue: '9.99' }]);
    expect(a.state[BASIC]).toBe('price_b2');
    const b = scriptedPool(withAmounts({ [BASIC]: 'price_b1', [AMT_BASIC]: '9.99', [MAP]: { price_b1: 'parcel_tool' } }));
    await save(b.pool, [{ key: BASIC, jsonValue: 'price_b1' }]);
    expect(sqlOf(b.calls)).toContain('COMMIT');
  });

  it('a missing amount row refuses only a save that carries that amount', async () => {
    const { pool } = scriptedPool({ ...fresh(), [BASIC]: 'price_b1', [MAP]: { price_b1: 'parcel_tool' } });
    const err = await save(pool, [{ key: AMT_BASIC, jsonValue: '9.99' }]).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ConfigValueRefusedError);
    expect((err as ConfigValueRefusedError).reason).toMatch(/missing from this database/);
  });

  it('property: every valid amount round-trips through parse and format (en-CA CAD)', () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 9999 }), fc.integer({ min: 0, max: 99 }), (d, c) => {
        const raw = `${d}.${String(c).padStart(2, '0')}`;
        expect(checkTextSetting(AMT_BASIC, raw)).toBeNull();
        expect(planAmountCents(raw)).toBe(d * 100 + c);
        const shown = formatPlanAmount(raw);
        expect(shown).not.toBeNull();
        expect(shown!.startsWith('$')).toBe(true);
        expect(Math.round(Number(shown!.replace(/[$,]/g, '')) * 100)).toBe(d * 100 + c);
      }),
    );
  });

  it('property: a value the pattern refuses gives nothing from parse and format', () => {
    fc.assert(
      fc.property(fc.oneof(fc.string(), fc.integer(), fc.constant(null), fc.constant(undefined), fc.double()), (v) => {
        if (typeof v === 'string' && v !== '' && checkTextSetting(AMT_BASIC, v) === null && v === v.trim()) return;
        expect(planAmountCents(v)).toBeNull();
        expect(formatPlanAmount(v)).toBeNull();
      }),
    );
  });

  it('format examples: 9.99 is $9.99, 1234.50 is $1,234.50; "9.9", "9.999", "$9.99" and a number give nothing', () => {
    expect(formatPlanAmount('9.99')).toBe('$9.99');
    expect(formatPlanAmount('1234.50')).toBe('$1,234.50');
    for (const v of ['9.9', '9.999', '$9.99', 9.99, '', null]) expect(formatPlanAmount(v), String(v)).toBeNull();
  });

  it('readPlanDisplayPrices answers each plan as server text, or null for an unset or malformed value', async () => {
    const db = { query: vi.fn(async () => ({ rowCount: 2, rows: [{ variable_key: AMT_BASIC, variable_value_json: '9.99' }, { variable_key: AMT_PRO, variable_value_json: '14.9' }] })) };
    expect(await readPlanDisplayPrices(db as never)).toEqual({ basic: '$9.99', pro: null });
    const empty = { query: vi.fn(async () => ({ rowCount: 0, rows: [] })) };
    expect(await readPlanDisplayPrices(empty as never)).toEqual({ basic: null, pro: null });
  });
});
