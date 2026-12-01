// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.3 (closed status list; the not_evaluated reasons and their sentences);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-06 (honest display), FE-41 (a not-evaluated option, no size).
//
// task-74 (1.1, MF-104) · the customer rule for implausible lot sizes. ONE-13 a (RR-0167, decision-37, MORNING-DECISIONS.md:738): lots under 50 m2 or
// over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number; RR-0612 (MORNING-DECISIONS.md:3140) 2a: the lot's own size is
// hidden too; 2b: the lot-size reason always wins. Plan PLAN-74-v1 section 3 (tests first, red through the real hooks), carried defaults i to v:
//   L1  the registry sentence of the reason is the bare words "Not yet evaluated" (default ii; no digit, fe.05).
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const PR = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')) as {
  status_text: Record<string, string>;
};
const SENTENCE = 'Not yet evaluated';

describe('L1: the reason sentence in the display text registry', () => {
  it('status_text["not_evaluated:lot_size_implausible"] is exactly "Not yet evaluated", with no digit', () => {
    const s = PR.status_text['not_evaluated:lot_size_implausible'];
    expect(s).toBe(SENTENCE);
    expect(s).not.toMatch(/\d/);
  });
});
