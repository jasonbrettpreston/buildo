// SPEC LINK: docs/specs/02-web-admin/86_control_panel.md §5 (dated note 2026-11-26, the text kind of setting; task-71, MF-87)
//            docs/specs/02-web-admin/20_stripe_web_checkout.md §2 (dated note 2026-11-26: the ids are saved in the admin page)
//
// task-71 T8 (RR-0529 items 1 and 2; RR-0501 wiring) · the admin save through the real database to the checkout readers, on the repo's
// disposable testcontainer (every migration applied by the harness). applyConfigUpdate opens and commits its OWN transaction, so the saves here
// really commit: the three text keys and the map row are read in beforeAll and written back in afterAll, because
// src/tests/db/mf47-checkout.db.test.ts:83 asserts the Stripe keys are empty strings in the shared container. Fake ids only.
// task-466 T3c (MF-86 D-3 c): the two plan amount rows (migration 336) join the saved and restored keys; a saved amount is read back by
// readPlanDisplayPrices as server text. The Stripe check runs in the route, not here (applyConfigUpdate never calls Stripe).
import type { Pool } from 'pg';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { dbAvailable, getTestPool } from './setup-testcontainer';
import { applyConfigUpdate, ConfigValueRefusedError } from '@/lib/admin/control-panel';
import { readPlanPriceIds, readPlanDisplayPrices } from '@/lib/stripe/parcel-plans';
import { resolvePriceProduct, _resetPriceProductMapCacheForTests } from '@/lib/entitlements';

const BASIC = 'stripe_price_id_parcel_tool_basic';
const PRO = 'stripe_price_id_parcel_tool_pro';
const PORTAL = 'stripe_portal_configuration_id_parcel_tool';
const MAP = 'stripe_price_product_map';
const AMT_BASIC = 'parcel_tool_price_display_basic';
const AMT_PRO = 'parcel_tool_price_display_pro';
const KEYS = [BASIC, PRO, PORTAL, MAP, AMT_BASIC, AMT_PRO];

const readRows = async (pool: Pool): Promise<Record<string, string>> => {
  const r = await pool.query<{ variable_key: string; t: string }>(
    'SELECT variable_key, variable_value_json::text AS t FROM logic_variables WHERE variable_key = ANY($1::text[])',
    [KEYS],
  );
  return Object.fromEntries(r.rows.map((x) => [x.variable_key, x.t]));
};
const json = async (pool: Pool, key: string): Promise<unknown> =>
  (await pool.query('SELECT variable_value_json FROM logic_variables WHERE variable_key = $1', [key])).rows[0]?.variable_value_json;
const save = (pool: Pool, items: Array<[string, string]>) =>
  applyConfigUpdate(pool, { logicVariables: items.map(([key, jsonValue]) => ({ key, value: null, jsonValue })) });

describe.skipIf(!dbAvailable())('task-71 T8: a text-setting save reaches the checkout readers (live DB)', () => {
  let pool: Pool;
  let original: Record<string, string> = {};

  const restore = async () => {
    for (const [k, t] of Object.entries(original)) {
      await pool.query('UPDATE logic_variables SET variable_value_json = $2::jsonb WHERE variable_key = $1', [k, t]);
    }
  };

  beforeAll(async () => {
    pool = getTestPool() as Pool;
    original = await readRows(pool);
    expect(Object.keys(original).sort()).toEqual([...KEYS].sort());
  });
  afterAll(async () => {
    await restore();
    expect(await readRows(pool)).toEqual(original);
  });
  beforeEach(async () => {
    await pool.query("UPDATE logic_variables SET variable_value_json = '\"\"'::jsonb WHERE variable_key = ANY($1::text[])", [[BASIC, PRO, PORTAL, AMT_BASIC, AMT_PRO]]);
    await pool.query("UPDATE logic_variables SET variable_value_json = '{}'::jsonb WHERE variable_key = $1", [MAP]);
    _resetPriceProductMapCacheForTests();
  });

  it('the first save from the empty map commits; readPlanPriceIds and resolvePriceProduct answer the saved ids', async () => {
    await save(pool, [[BASIC, 'price_t8basic1'], [PRO, 'price_t8pro1']]);
    expect(await readPlanPriceIds(pool)).toEqual({ basic: 'price_t8basic1', pro: 'price_t8pro1' });
    _resetPriceProductMapCacheForTests();
    expect(await resolvePriceProduct(pool, 'price_t8basic1')).toBe('parcel_tool');
    expect(await resolvePriceProduct(pool, 'price_t8pro1')).toBe('parcel_tool');
  });

  it('two saves at once leave the map lines equal to the stored ids', async () => {
    await Promise.all([save(pool, [[BASIC, 'price_t8race1']]), save(pool, [[BASIC, 'price_t8race2']])]);
    const stored = (await json(pool, BASIC)) as string;
    expect(['price_t8race1', 'price_t8race2']).toContain(stored);
    expect(await json(pool, MAP)).toEqual({ [stored]: 'parcel_tool' });
  });

  it("clearing an id leaves readPlanPriceIds answering '' for that plan and removes its map line", async () => {
    await save(pool, [[BASIC, 'price_t8basic1'], [PRO, 'price_t8pro1']]);
    await save(pool, [[PRO, '']]);
    expect(await readPlanPriceIds(pool)).toEqual({ basic: 'price_t8basic1', pro: '' });
    expect(await json(pool, MAP)).toEqual({ price_t8basic1: 'parcel_tool' });
  });

  it('a refused save leaves both rows byte-equal', async () => {
    await save(pool, [[BASIC, 'price_t8basic1']]);
    const before = await readRows(pool);
    const err = await save(pool, [[PRO, 'price_t8basic1']]).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ConfigValueRefusedError);
    expect(await readRows(pool)).toEqual(before);
  });

  it('task-466 T3c: a saved amount is read back as "$9.99"; a clear reads back as nothing', async () => {
    await save(pool, [[BASIC, 'price_t8basic1'], [AMT_BASIC, '9.99']]);
    expect(await readPlanDisplayPrices(pool)).toEqual({ basic: '$9.99', pro: null });
    await save(pool, [[AMT_BASIC, '']]);
    expect(await readPlanDisplayPrices(pool)).toEqual({ basic: null, pro: null });
  });
});
