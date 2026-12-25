// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-44 (store metric only; the page producer sends each number pre-formatted in both
//            units; the client only switches which is shown, with no maths; one toggle, remembered per user, default imperial),
//            docs/specs/02-web-admin/128_surface_standard_policy.md Rule 16, docs/specs/03-mobile/99_mobile_state_architecture.md §3.4c and §B5.
//
// task-565 (MF-153 C4; PLAN-565-v3 section 2 U6, U8): the FE-44 lock, owed since 2026-11-14. It reads files only (no DB, no network, no phone runtime):
// (1) the page sends both strings: every option size part with the area_sqft rule has a size.m2 sibling with the area_m2 rule, each a formatted text;
// (2) the phone holds no conversion: no factor name or factor digits in the units store, the binding, the host, the shell hook or the lot route;
// (3) one toggle: the one units store, default imperial, two values, an unknown stored value read as imperial;
// (4) remembered per user: clearLocalSessionState (authStore.ts) resets it, so a sign-out returns the next user to imperial (the reading of RR-1311).
// Each check has a planted failure (in memory) so it cannot pass vacuously.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const stripComments = (s: string): string => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1');

type Part = { role?: string; rule?: string; text?: unknown; key?: string };
const partsOf = (o: unknown): Part[] => {
  const out: Part[] = [];
  const walk = (v: unknown): void => {
    if (Array.isArray(v)) { v.forEach(walk); return; }
    if (v === null || typeof v !== 'object') return;
    const r = v as Record<string, unknown>;
    if (typeof r.role === 'string' && typeof r.key === 'string') out.push(r as Part);
    Object.values(r).forEach(walk);
  };
  walk(o);
  return out;
};
/** The options whose area_sqft size part has no area_m2 sibling with a formatted text. */
function bothUnitsProblems(parts: Part[]): string[] {
  const m2 = new Map(parts.filter((p) => p.role === 'size.m2').map((p) => [String(p.key).replace(/\.size\.m2$/, ''), p]));
  return parts.filter((p) => p.role === 'size.value' && p.rule === 'area_sqft').flatMap((p) => {
    const o = String(p.key).replace(/\.size\.value$/, '');
    const s = m2.get(o);
    return s !== undefined && s.rule === 'area_m2' && typeof s.text === 'string' && s.text.length > 0 ? [] : [o];
  });
}

const PHONE = [
  'mobile/src/store/unitsStore.ts',
  'mobile/src/components/surfaces/ReportBinding.tsx',
  'mobile/src/components/surfaces/ReportPageHost.tsx',
  'mobile/src/hooks/useReportShell.ts',
  'mobile/app/(app)/parcel-tool/[parcelId].tsx',
  // output review round 1 review#18 (grounder ruling G-R1-FOLD item 9): + the sizing code and the model-bottom table; buildFrame.ts stays out (the
  // building demo's sample constants, not the Units conversion; metric drawing size.m2 as sent is pinned by T-W1c in reportShell.behaviour). Prior: five files.
  'mobile/src/lib/reportSizing.ts',
  'mobile/src/constants/shellModelBottom.ts',
  // task-578 (MF-165 P4, trap 6): + the rail text-fit table
  'mobile/src/constants/railFit.ts',
];
const FACTOR = /SQFT_PER_M2|SQM_TO_SQFT|M_TO_FT|parcels_m_to_ft|sqft_per_m2|10\.76|0\.0929|3\.28/;
const factorProblems = (files: Record<string, string>): string[] => Object.entries(files).filter(([, s]) => FACTOR.test(stripComments(s))).map(([f]) => f);

describe('FE-44 (task-565): the page sends both units, the phone only picks one', () => {
  it('(1) every area_sqft option size part has its area_m2 sibling, a formatted string (the v21 mobile page)', () => {
    const parts = partsOf(JSON.parse(read('src/tests/fixtures/report-page/v21.mobile.json')));
    expect(parts.filter((p) => p.role === 'size.value' && p.rule === 'area_sqft').length).toBeGreaterThan(0);
    expect(bothUnitsProblems(parts)).toEqual([]);
    // planted: an option with no m² string is found
    expect(bothUnitsProblems([{ role: 'size.value', rule: 'area_sqft', key: 'o9.size.value', text: '1 sq ft' }])).toEqual(['o9']);
  });
  it('(2) no conversion factor in the units store, the binding, the host, the shell hook or the lot route', () => {
    const files = Object.fromEntries(PHONE.map((f) => [f, read(f)]));
    expect(factorProblems(files)).toEqual([]);
    expect(factorProblems({ planted: 'const sqft = m2 * 10.7639;' })).toEqual(['planted']);
  });
  it('(3) one toggle: the one units store, default imperial, two values, an unknown stored value read as imperial', () => {
    const src = stripComments(read('mobile/src/store/unitsStore.ts'));
    expect(src).toMatch(/export type Units = 'imperial' \| 'metric';/);
    expect(src).toMatch(/units: 'imperial',/);
    expect(src).toMatch(/cleanUnits = \(v: unknown\): Units => \(v === 'metric' \? 'metric' : 'imperial'\)/);
    expect(src).toMatch(/merge: [^\n]*cleanUnits\(/);
    const stores = fs.readdirSync(path.join(ROOT, 'mobile/src/store')).filter((f) => /'imperial'/.test(read(`mobile/src/store/${f}`)));
    expect(stores).toEqual(['unitsStore.ts']);
  });
  it('(4) remembered per user: clearLocalSessionState resets the units store (a sign-out returns the next user to imperial, the reading of RR-1311)', () => {
    const resets = (s: string): boolean => { const b = stripComments(s); const i = b.indexOf('clearLocalSessionState'); return i >= 0 && /useUnitsStore\.getState\(\)\.reset\(\)/.test(b.slice(i)); };
    expect(resets(read('mobile/src/store/authStore.ts'))).toBe(true);
    expect(resets('export function clearLocalSessionState() { // useUnitsStore.getState().reset();\n }')).toBe(false);
  });
});
