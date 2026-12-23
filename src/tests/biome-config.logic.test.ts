// SPEC LINK: docs/specs/00_engineering_standards.md §12.1 (:311-312)
//
// task-573 (RR-1331): pins the one biome.json entry that keeps the phone folder out of the biome project scan.
// Reason: the biome type scan, needed by the nursery rule noFloatingPromises (biome.json linter.rules.nursery),
// hangs on the phone engine file mobile/src/lib/buildScene.ts, so the commit hook's lint step (lint-staged ->
// biome check --no-errors-on-unmatched on staged files under src/app/api, src/features/leads, src/lib/observability)
// never finished. The entry `!!mobile/**` force-ignores the phone folder (not indexed, not checked). The evidence is
// the measured runs of task-573 (docs/reports/lanes/2026-12-23/mcfix573/); the installed schema is silent on the
// double bang. The bare form `!!mobile` does not work (it still hangs).
// Measured with biome 2.4.12 (installed; the schema line of biome.json says 2.4.10). T1 pins the config text only,
// not that biome finishes: on any biome bump, re-run the AFTER probe command of task-573.
// Remove the entry when that file is fixed (REMOVE_WHEN below). T2 pins that the three lint folders stay listed.

import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const REPO_ROOT = path.resolve(__dirname, '../../');
const PHONE_ENTRY = '!!mobile/**';
const REMOVE_WHEN =
  'remove this entry and T1 together when mobile/src/lib/buildScene.ts no longer hangs the biome type scan (task-573, RR-1331)';
const LINT_FOLDERS = ['src/features/leads/**', 'src/lib/observability/**', 'src/app/api/**'];

function readIncludes(): string[] {
  const cfg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'biome.json'), 'utf8'));
  return cfg.files.includes as string[];
}

describe('biome.json files.includes (task-573)', () => {
  it('T1: holds the phone force-ignore entry exactly once, as the last entry', () => {
    const includes = readIncludes();
    expect(includes.filter((e) => e === PHONE_ENTRY).length, `${PHONE_ENTRY}: ${REMOVE_WHEN}`).toBe(1);
    expect(includes[includes.length - 1], `${PHONE_ENTRY}: ${REMOVE_WHEN}`).toBe(PHONE_ENTRY);
  });

  it('T2: still lists the three lint folders', () => {
    const includes = readIncludes();
    for (const folder of LINT_FOLDERS) expect(includes).toContain(folder);
  });
});
