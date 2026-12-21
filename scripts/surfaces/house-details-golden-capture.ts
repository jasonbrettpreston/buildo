#!/usr/bin/env tsx
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 (one props golden per state per target; regenerated, never
//            hand-edited), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-07 (every target renders the same declaration), FE-74.
//
// task-556 MF-144 (PLAN-556-v5 section 3.7; route ruling Sonnet-Route-556-C2 amendment A1) · writes or checks the mobile props goldens of S-103
// `report_house_details_entry` (src/tests/fixtures/surfaces/report_house_details_entry/<golden>.mobile.json), in the tracked-golden-capture.ts form.
// The phone draws the form as the house_details section of the report page (ReportBinding.tsx), from the page table's parts; each golden is that
// section's props tree for one F02 state, drawn from the page_house_details_open view with the house form's device state of that state (HOUSE_STATES),
// plus the descriptor/content/form-schema fingerprint SV-SCREEN checks. The mobile jest test (mobile/__tests__/reportScreens.golden.test.ts) asserts the
// same equality. Run from the repo root with the mobile path aliases:
//   node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/house-details-golden-capture.ts --write | --check
// Pure over committed files; no DB, no network. After a --write, run scripts/surfaces/emit-mobile-surfaces.mjs --write (the mobile copy).
import fs from 'node:fs';
import path from 'node:path';
import { houseSectionProps, HOUSE_STATES } from '../../mobile/src/components/surfaces/ReportBinding';
import type { PageView } from '../../mobile/src/components/surfaces/ReportBinding';
// @ts-expect-error plain ESM helper without types
import { sha16 } from './report-checks.mjs';

const REPO = path.resolve(__dirname, '..', '..');
const ID = 'report_house_details_entry';
const DIR = path.join(REPO, 'src/tests/fixtures/surfaces', ID);
const DESCRIPTOR = 'scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json';
const CONTENT = 'scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json';
const SCHEMA = 'scripts/surfaces/_schema/house-details-entry-contract.json';
const PAGE = 'src/tests/fixtures/report-page/props/page_house_details_open.mobile.json';

const rj = (p: string): Record<string, unknown> => JSON.parse(fs.readFileSync(path.join(REPO, p), 'utf8')) as Record<string, unknown>;
const page = rj(PAGE);
/** The lookup attaches the response's house value to the page view (lookup-flow.ts), so the view is composed here the same way. */
const view = { ...(page.view as PageView), house: (page.response_fixture as { house: PageView['house'] }).house } as PageView;
const descriptor = rj(DESCRIPTOR) as { states: Array<{ name: string; golden: string }> };

function goldenText(state: string): string {
  const files = [CONTENT, DESCRIPTOR, SCHEMA].sort();
  const doc = {
    surface: ID,
    state,
    target: 'mobile',
    covers: [state],
    props: houseSectionProps(view, state),
    fingerprint: { files: Object.fromEntries(files.map((f) => [f, sha16(path.join(REPO, f)) as string])) },
  };
  return `${JSON.stringify(doc, null, 2)}\n`;
}

function main(argv: string[]): void {
  const states = descriptor.states.map((s) => s.name);
  const missing = states.filter((s) => !Object.hasOwn(HOUSE_STATES, s));
  if (missing.length) throw new Error(`house-details-golden-capture: no house form state for ${missing.join(', ')}`);
  const names = descriptor.states.map((s) => s.golden).sort();
  const problems: string[] = [];
  for (const s of descriptor.states) {
    const p = path.join(DIR, `${s.golden}.mobile.json`);
    const fresh = goldenText(s.name);
    if (argv.includes('--write')) {
      fs.mkdirSync(DIR, { recursive: true });
      fs.writeFileSync(p, fresh);
    } else if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== fresh) problems.push(`STALE ${path.relative(REPO, p)}`);
  }
  if (fs.existsSync(DIR)) for (const f of fs.readdirSync(DIR)) if (f.endsWith('.mobile.json') && !names.includes(f.replace(/\.mobile\.json$/, ''))) problems.push(`STRAY ${f}`);
  for (const l of problems) console.error(l);
  console.log(argv.includes('--write') ? `wrote ${names.length} goldens` : problems.length ? `house details goldens FAIL (${problems.length})` : `house details goldens ok (${names.length})`);
  if (problems.length) process.exitCode = 1;
}

main(process.argv.slice(2));
