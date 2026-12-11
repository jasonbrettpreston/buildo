#!/usr/bin/env node
// task-540 A (RR-1084 item 1, "1-4 yes"; A built on the tooling card, RR-1085): the pin route of the commit's quick run.
// The related run of the pre-commit list (.husky/pre-commit-checks.sh) follows the import graph of staged src/ and scripts/ sources,
// so it cannot see a test that pins a count or a line of a file it only READS as text (the report renderer pin of the surface
// conformance test, the report colour count, the bindings count, the no-maths walk, a cite-line pin). Such drift was found only at
// the push station (task-525: four of five failed station runs were renderer pin re-measures). This file names each such test and the
// paths it reads; the list runs the tests whose paths are staged, so the drift fails at the commit.
//
//   git diff --cached --name-only --diff-filter=ACMRD | node scripts/hooks/pin-tests.mjs [--table <json>] [--root <dir>]
//
// stdin: one staged path per line. stdout: the selected test files, one per line, sorted and unique (nothing when none matches).
// A table row whose test file does not exist refuses (exit 2) with one line on stderr; the list's && chain then stops the commit.
// A `reads` entry ending in / is a folder prefix; any other entry is one exact path.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/** The closed table of drifting pin and count tests: { test, reads, why }. */
export const PIN_TESTS = [
  {
    test: 'src/tests/surfaces/surface-conformance.logic.test.ts',
    reads: ['src/components/report/ReportPage.tsx', 'src/components/report/ReportView.tsx', 'src/components/report/ReportPageToggles.tsx'],
    why: 'REPORT_RENDERER_PIN counts the class and element uses of the three renderer files (judged in C-12); station fails at 374ffb51e, af48c0236, 0a89ba5ef, 96476e9fc, a05379050',
  },
  {
    test: 'src/tests/surfaces/report-colours.logic.test.ts',
    reads: ['src/app/globals.css', 'mobile/tailwind.config.js', 'mobile/src/constants/reportPage.ts', 'src/components/report/ReportPage.tsx'],
    why: 'the report colour and shadow counts are read from these four files as text (expected 5 to be 3 at 374ffb51e)',
  },
  {
    test: 'src/tests/surfaces/surface-validate.logic.test.ts',
    reads: ['scripts/surfaces/', 'scripts/analysis/report-schema.mjs', 'src/lib/surfaces/generated/', 'src/tests/fixtures/surfaces/report/'],
    why: 'the surface validator counts (the S-sbind count 683 to 710 at 81c1b848f) are read from the surface descriptors and the generated files',
  },
  {
    test: 'src/tests/surfaces/report-no-maths.logic.test.ts',
    reads: ['src/lib/surfaces/report/', 'src/components/report/', 'src/app/admin/report-preview/', 'src/lib/surfaces/report-images/', 'scripts/surfaces/_schema/bindings.json'],
    why: 'the no-maths walk reads every file of its DIRS and the bindings file as text (0c7018f35)',
  },
  {
    test: 'src/tests/fix-tune.logic.test.ts',
    reads: ['mobile/src/hooks/useParcelLookup.ts'],
    why: 'a cite-line pin on the parcel lookup hook (2e0dc9798, fixed by 0d2eb3b4a)',
  },
  {
    test: 'src/tests/surfaces/search-reports-left.logic.test.ts',
    reads: ['mobile/src/hooks/useParcelLookup.ts'],
    why: 'a cite-line pin on the parcel lookup hook (2e0dc9798, fixed by 0d2eb3b4a)',
  },
  {
    test: 'src/tests/surfaces/contract-binding.logic.test.ts',
    reads: ['scripts/surfaces/_schema/', 'docs/specs/02-web-admin/135_mcfrontend_decisions_register.md'],
    why: 'reads the surface schema files and the decisions register as text (165754ba6)',
  },
  {
    test: 'src/tests/surfaces/render-smoke.logic.test.ts',
    reads: ['scripts/surfaces/_schema/', 'docs/specs/02-web-admin/135_mcfrontend_decisions_register.md'],
    why: 'reads the surface schema files and the decisions register as text (165754ba6)',
  },
  {
    test: 'src/tests/report-page-expiry-floor.logic.test.ts',
    reads: ['src/tests/fixtures/report-page/'],
    why: 'the expiry floor of the report-page golden files (task-540 H): an expires_at earlier than the far-future floor is refused',
  },
];

const matches = (read, p) => (read.endsWith('/') ? p.startsWith(read) : p === read);

/**
 * PURE (given `exists`): the test files of `table` whose reads match a path of `paths`, sorted and unique. Throws when a table test
 * file does not exist (checked for every row, whether or not it matches), naming the file.
 * @param {string[]} paths  repo-relative staged paths
 * @param {{test:string, reads:string[], why:string}[]} [table]
 * @param {(p:string)=>boolean} [exists]
 * @returns {string[]}
 */
export function pinTestsFor(paths, table = PIN_TESTS, exists = (p) => fs.existsSync(path.join(ROOT, p))) {
  for (const row of table) {
    if (!exists(row.test)) throw new Error(`the table names ${row.test}, which does not exist`);
  }
  const list = (Array.isArray(paths) ? paths : []).map((p) => String(p).trim()).filter(Boolean);
  const out = new Set();
  for (const row of table) {
    if (list.some((p) => row.reads.some((r) => matches(r, p)))) out.add(row.test);
  }
  return [...out].sort();
}

function main(argv) {
  const at = (flag) => { const i = argv.indexOf(flag); return i >= 0 ? argv[i + 1] : undefined; };
  const refuse = (why) => { process.stderr.write(`pin-tests: REFUSED: ${why}\n`); process.exitCode = 2; };
  const root = at('--root') ?? ROOT;
  let table = PIN_TESTS;
  const tableFile = at('--table');
  if (tableFile !== undefined) {
    try {
      table = JSON.parse(fs.readFileSync(tableFile, 'utf8'));
    } catch (e) {
      refuse(`the table ${tableFile} cannot be read: ${e instanceof Error ? e.message : String(e)}`);
      return;
    }
  }
  let input = '';
  try {
    input = fs.readFileSync(0, 'utf8');
  } catch {
    input = '';
  }
  try {
    const tests = pinTestsFor(input.split('\n'), table, (p) => fs.existsSync(path.join(root, p)));
    if (tests.length) process.stdout.write(`${tests.join('\n')}\n`);
  } catch (e) {
    refuse(e instanceof Error ? e.message : String(e));
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
