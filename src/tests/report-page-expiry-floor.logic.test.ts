// SPEC LINK: docs/specs/00-architecture/08_agents.md section 7 (the tooling card task-540, item H; RR-1084, RR-1085); the floor example (year 2090) is the grounder's ruling D of the push failure of 2026-12-11
//
// Every expires_at in the report-page golden files (src/tests/fixtures/report-page/, props included) sorts at or after the far-future
// floor, so a fixture picture never expires by the real clock (the page hides a picture whose link expired). null is accepted; a number,
// free text or any other value is refused. Each refusal names the file and the value.
// The floor covers fixtures under src/tests/fixtures/report-page/ only. A test that needs the expired state passes its own clock or an
// in-test value. Changing the floor is the one constant FLOOR below, edited by the lane that owns the report page.
// The commit's pin route (scripts/hooks/pin-tests.mjs) runs this file when a file under src/tests/fixtures/report-page/ is staged.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '../..');
const DIR = 'src/tests/fixtures/report-page';
const FLOOR = '2090-01-01T00:00:00.000Z';
const DATE_T = /^\d{4}-\d{2}-\d{2}T/;

type Doc = { file: string; json: unknown };

/** PURE: every expires_at value at any depth of a parsed JSON value. */
function expiries(v: unknown, out: unknown[] = []): unknown[] {
  if (Array.isArray(v)) {
    for (const x of v) expiries(x, out);
    return out;
  }
  if (v && typeof v === 'object') {
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
      if (k === 'expires_at') out.push(x);
      else expiries(x, out);
    }
  }
  return out;
}

/** PURE: the refusals for a set of parsed files: an expires_at earlier than the floor, or one that is neither null nor a date-and-T string. */
function expiryProblems(docs: Doc[], floor = FLOOR): string[] {
  const problems: string[] = [];
  for (const d of docs) {
    for (const x of expiries(d.json)) {
      if (x === null) continue;
      if (typeof x !== 'string' || !DATE_T.test(x)) problems.push(`${d.file}: expires_at ${JSON.stringify(x)} is not null nor a date-and-time string`);
      else if (x < floor) problems.push(`${d.file}: expires_at ${x} is earlier than the floor ${floor}`);
    }
  }
  return problems;
}

/** Every *.json under the report-page fixtures, props included, parsed. */
function readDocs(): Doc[] {
  const docs: Doc[] = [];
  const walk = (rel: string): void => {
    for (const e of fs.readdirSync(path.join(ROOT, rel), { withFileTypes: true })) {
      const r = `${rel}/${e.name}`;
      if (e.isDirectory()) walk(r);
      else if (e.name.endsWith('.json')) docs.push({ file: r, json: JSON.parse(fs.readFileSync(path.join(ROOT, r), 'utf8')) as unknown });
    }
  };
  walk(DIR);
  return docs.sort((a, b) => a.file.localeCompare(b.file));
}

describe('task-540 H: the report-page fixture expiry floor', () => {
  it('EF1: green on the repo data (every expires_at at or after the floor); red on a plant of 2026-12-11T12:00:00.000Z in one gallery fixture', () => {
    const docs = readDocs();
    expect(docs.some((d) => d.file.endsWith('/props/page_gallery.mobile.json'))).toBe(true);
    expect(docs.reduce((n, d) => n + expiries(d.json).length, 0)).toBeGreaterThan(0);
    expect(expiryProblems(docs)).toEqual([]);
    const planted = docs.map((d) => (d.file.endsWith('/gallery.web.json')
      ? { ...d, json: JSON.parse(JSON.stringify(d.json).replace(/"expires_at":"[^"]*"/, '"expires_at":"2026-12-11T12:00:00.000Z"')) as unknown }
      : d));
    expect(expiryProblems(planted)).toEqual([`${DIR}/gallery.web.json: expires_at 2026-12-11T12:00:00.000Z is earlier than the floor ${FLOOR}`]);
  });

  it('EF2: a numeric or free-text expires_at is refused; null is accepted', () => {
    const one = (v: unknown): Doc[] => [{ file: 'x.json', json: { pictures: [{ url: 'u', expires_at: v }] } }];
    expect(expiryProblems(one(4102444800000))).toEqual(['x.json: expires_at 4102444800000 is not null nor a date-and-time string']);
    expect(expiryProblems(one('soon'))).toEqual(['x.json: expires_at "soon" is not null nor a date-and-time string']);
    expect(expiryProblems(one(null))).toEqual([]);
    expect(expiryProblems(one('2099-01-01T00:00:00.000Z'))).toEqual([]);
  });
});
