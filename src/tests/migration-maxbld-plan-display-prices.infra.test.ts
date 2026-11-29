// 🔗 SPEC LINK: docs/specs/02-web-admin/20_stripe_web_checkout.md §2 (dated note 2026-11-28: the plan amounts saved with the price ids; task-466, MF-86)
//             docs/specs/02-web-admin/86_control_panel.md §5 (dated note 2026-11-28: the two amount settings of the MaxBLD Stripe group)
//             docs/specs/02-web-admin/128_surface_standard_policy.md §2 rule 3 (every tunable is a registered setting)
//
// task-466 T1 (PLAN-466-v1 section 4 B1, MF-86 D-3 c: "the price shows from a DB setting saved with the Stripe price ids") · reads
// migrations/336_maxbld_plan_display_prices.sql as text (no DB; the live proof is the orchestrator's rehearsal on the test stack):
//   (a) two rows, parcel_tool_price_display_basic and parcel_tool_price_display_pro, in the migration 322 form (322:67-70): variable_value 0,
//       variable_value_json '""'::jsonb, never in the seed, ON CONFLICT DO NOTHING, no seeded amount (RR-0541 Q1: the amounts are what the
//       operator saves with the ids and the admin save checks against Stripe);
//   (b) the DOWN block is comment-only (migrate.js runs every uncommented line, 322:75);
//   (c) the logic-variable registry doc names both keys (scripts/generate-logic-vars-docs.mjs reads migrations/*.sql).
// Each RED plant is an in-memory copy of the text, never a file edit.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import seed from '../../scripts/seeds/logic_variables.json';

const FILE = 'migrations/336_maxbld_plan_display_prices.sql';
const sql = (): string => fs.readFileSync(path.join(process.cwd(), FILE), 'utf8');
const upOf = (s: string): string => (s.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
const downOf = (s: string): string => (s.split(/^--\s*DOWN/m)[1] ?? '').split('\n').slice(1).join('\n');
const KEYS = ['parcel_tool_price_display_basic', 'parcel_tool_price_display_pro'] as const;

describe('(a) the two amount rows, in the migration 322 form', () => {
  it.each(KEYS)('%s: variable_value 0 and an empty JSONB string, not in the seed', (k) => {
    expect(upOf(sql())).toMatch(new RegExp(`\\('${k}',\\s*0,\\s*'""'::jsonb`));
    expect((seed as Record<string, unknown>)[k]).toBeUndefined();
  });
  it('one INSERT, ON CONFLICT (variable_key) DO NOTHING (an operator save survives a re-run), inside one transaction', () => {
    const up = upOf(sql());
    expect((up.match(/INSERT INTO logic_variables/g) ?? []).length).toBe(1);
    expect(up).toMatch(/ON CONFLICT \(variable_key\) DO NOTHING/);
    expect(up).toMatch(/^BEGIN;/m);
    expect(up).toMatch(/^COMMIT;/m);
  });
  it('no amount and no Stripe id is typed in the migration (the amounts are saved by the operator and checked at save)', () => {
    const up = upOf(sql());
    expect(up).not.toMatch(/'"\$?\d+\.\d{2}"'/);
    expect(up).not.toMatch(/\b(price|prod|bpc)_[A-Za-z0-9]{6,}/);
  });
  it('RED plant: a seeded amount is caught', () => {
    const planted = upOf(sql().replace(`('${KEYS[1]}', 0, '""'::jsonb`, `('${KEYS[1]}', 0, '"14.99"'::jsonb`));
    expect(planted).toMatch(/'"\$?\d+\.\d{2}"'/);
  });
  it('touches no table or column (two settings rows only)', () => {
    expect(upOf(sql())).not.toMatch(/\b(ALTER|CREATE|DROP|UPDATE|DELETE)\b/);
  });
});

describe('(b) the DOWN is comment-only', () => {
  it('a DOWN block exists and has no uncommented line', () => {
    expect(sql()).toMatch(/^--\s*DOWN/m);
    expect(downOf(sql()).split('\n').filter((l) => l.trim() !== '' && !/^\s*--/.test(l))).toEqual([]);
  });
});

describe('(c) the registry doc is current for the two keys', () => {
  it.each(KEYS)('%s is named in docs/reference/logic-variables-registry.md', (k) => {
    expect(fs.readFileSync(path.join(process.cwd(), 'docs/reference/logic-variables-registry.md'), 'utf8')).toContain(k);
  });
});
