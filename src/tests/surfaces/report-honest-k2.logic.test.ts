// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md section 6.6 rules 1, 5, 8 (hidden states counted; null is "—"; honest answers),
//            docs/specs/01-pipeline/69a_mcbylaw_register.md M-481 (confidence beside each reading), M-496 (unit size formula, unchanged);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the server formats), FE-34 (the v21 page contract).
//
// K2 honesty bundle, data-only page parts (operator 2026-11-13, verbatim "all recommendations accepted. proceed with the plan"; holistic recommendation
// ~/Buildo-scratch/review-20261113/HOLISTIC-RECOMMENDATION.md, Q1 keep O-17: no "By-law derived" downgrade, our settings explained in See details;
// Q2 "(by-law allows)" only on a figure with no setting or estimate behind it). Pure file reads: no DB, no network.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- page table JSON
const ROOT = process.cwd();
const readJson = (rel: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const PAGE = readJson('scripts/surfaces/_schema/report-page.json');
const PRESENTATION = readJson('scripts/surfaces/_schema/report-presentation.json');
const SEED_TEXT = readJson('scripts/surfaces/_schema/report-v2-seed/page-text.json');
const options = (): Json[] => (PAGE.sections as Json[]).filter((s) => s.kind === 'option');
const text = (key: string): string => String(PRESENTATION.page[key] ?? '');

describe('K2 Q2: "(by-law allows)" only where no setting or estimate sits behind the figure', () => {
  it('no option tile carries a size.sub part, and the words are in no page text', () => {
    for (const o of options()) expect((o.parts as Json[]).filter((p) => p.role === 'size.sub'), o.id).toEqual([]);
    expect(JSON.stringify(PRESENTATION.page)).not.toMatch(/by-law allows/i);
    expect(JSON.stringify(SEED_TEXT.texts)).not.toMatch(/by-law allows/i);
  });
});

describe('K2 Q1: our settings are explained in See details; the O-17 label is not downgraded', () => {
  it('each option See-details panel opens with a bound text that says some figures rest on our settings, not the by-law', () => {
    // task-484 (dated 2026-12-01; plan fold 19): Options 4 to 8 are frames with no See-details panel until their option cards, so the loop reads
    // only the option sections that hold a size.panel part; at least the three stored options do.
    const withPanel = options().filter((o) => (o.parts as Json[]).some((p) => String(p.role).startsWith('size.panel')));
    expect(withPanel.map((o) => o.id)).toEqual(expect.arrayContaining(['o1', 'o2', 'o3']));
    for (const o of withPanel) {
      const why = (o.parts as Json[]).find((p) => p.role === 'size.panel.why') as Json;
      expect(why.content, `${o.id} size.panel.why is content, not pending`).toBe('panel.settings_note');
    }
    const t = text('panel.settings_note');
    expect(t.length).toBeGreaterThan(40);
    expect(t).toMatch(/our (own )?settings/i);
    expect(t).toMatch(/not (the )?by-law/i);
  });
  it('O-17: the trust label "high" is still "By-law derived" (no downgrade, Q1)', () => {
    expect(PRESENTATION.trust_label.high).toBe('By-law derived');
  });
});

describe('K2 unit-size tile: See details says the figure includes the basement, not shared stairs and halls, in words only (M-496 formula unchanged; RR-0402, RR-0405)', () => {
  it('the houseplex panel has a row naming the basement and the shared stairs and halls it leaves out, with no figure', () => {
    const o3 = options().find((o) => o.scenario === 'detached_houseplex') as Json;
    const parts = o3.parts as Json[];
    const i = parts.findIndex((p) => p.role === 'size.row.label' && p.content === 'row.unit_size_basis');
    expect(i, 'the label part').toBeGreaterThan(-1);
    const v = parts[i + 1] as Json;
    expect([v.role, v.content]).toEqual(['size.row.value', 'row.unit_size_basis_value']);
    const t = text('row.unit_size_basis_value');
    expect(t).toMatch(/basement/i);
    expect(t, 'no digit in the basis text (RR-0402)').not.toMatch(/\d/);
    expect(t).toBe('the basement, not shared stairs and halls');
  });
});
