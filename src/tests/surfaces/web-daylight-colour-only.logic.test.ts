// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-61 (the one Daylight table), FE-31 (C-8 mapping unchanged);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 (one props golden per reachable state).
//
// task-474 McWeb card 9 (PLAN-474-v1 T4 and T5; RR-0546). The intended-colour proof of the Group A commit, held for that commit only: the goldens
// before the commit are copied beside the new ones as <state>.web.pre.json and deleted, with this file, in the first Group B commit.
//   T4: for each of the 19 goldens Group A moves (web_landing 2, web_help 1, web_terms 1, web_privacy 1, web_maxbld_error 2, mobile_parcel_search 12),
//       the new props tree with every className value stripped equals the old one stripped: a colour change passes, a dropped node, a changed word or
//       a changed href fails.
//   T5: card 7's and card 8's goldens (web_plans 6, web_checkout_success 4, web_checkout_cancel 1, web_account 7) keep their props byte for byte,
//       except the web_plans `boxes` class string of the two states that draw boxes (empty, partial) (four across, the one key, landing-v11/src.html:314 and plans.html:158).
// The fingerprint block is left out of both: it hashes the content and descriptor files, not the drawing.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- golden JSON
const GROOT = path.resolve(__dirname, '../fixtures/surfaces');
const pairs = (ids: readonly string[]): Array<[string, Json, Json]> => ids.flatMap((id) => fs.readdirSync(path.join(GROOT, id))
  .filter((f) => f.endsWith('.web.pre.json')).sort()
  .map((f): [string, Json, Json] => {
    const rd = (n: string): Json => JSON.parse(fs.readFileSync(path.join(GROOT, id, n), 'utf8')) as Json;
    return [`${id}/${f}`, rd(f), rd(f.replace('.web.pre.json', '.web.json'))];
  }));

/** The tree with every className value removed (the colour-only comparison). */
export const stripClasses = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(stripClasses);
  if (v === null || typeof v !== 'object') return v;
  return Object.fromEntries(Object.entries(v as Json).filter(([k]) => k !== 'className').map(([k, x]) => [k, stripClasses(x)]));
};

const MOVED = ['web_landing', 'web_help', 'web_terms', 'web_privacy', 'web_maxbld_error', 'mobile_parcel_search'] as const;
const KEPT = ['web_plans', 'web_checkout_success', 'web_checkout_cancel', 'web_account'] as const;
const BOXES_OLD = 'grid gap-4 md:grid-cols-2';
/** Four across above 1080 px, two down to 640 px, one on a phone (landing-v11/src.html:314, :348, :377; plans.html:158). */
const BOXES_NEW = 'grid grid-cols-1 gap-4 sm:grid-cols-2 min-[1081px]:grid-cols-4';

describe('T4 the Group A goldens move by class strings only', () => {
  it('19 goldens: the stripped new tree equals the stripped old tree; surface, state, target and covers unchanged', () => {
    const ps = pairs(MOVED);
    expect(ps).toHaveLength(19);
    for (const [f, before, after] of ps) {
      expect([f, stripClasses(after.props)]).toEqual([f, stripClasses(before.props)]);
      expect([f, after.surface, after.state, after.target, after.covers]).toEqual([f, before.surface, before.state, before.target, before.covers]);
    }
  });
  it('RED (planted): a dropped node, a changed word and a changed href each fail the stripped comparison; a colour change passes', () => {
    const [, before] = pairs(['web_help'])[0] as [string, Json, Json];
    const colour = JSON.parse(JSON.stringify(before.props).replace(/text-report-ink/g, 'text-report-muted')) as Json;
    expect(stripClasses(colour)).toEqual(stripClasses(before.props));
    const dropped = JSON.parse(JSON.stringify(before.props)) as Json;
    dropped.children[0].children.pop();
    expect(stripClasses(dropped)).not.toEqual(stripClasses(before.props));
    const word = JSON.parse(JSON.stringify(before.props).replace('"footer.terms"', '"footer.privacy"')) as Json;
    expect(stripClasses(word)).not.toEqual(stripClasses(before.props));
    const href = JSON.parse(JSON.stringify(before.props).replace('"href":"/terms"', '"href":"/termz"')) as Json;
    expect(stripClasses(href)).not.toEqual(stripClasses(before.props));
  });
});

describe('T5 card 7 and card 8 goldens keep their trees, except the four-across boxes', () => {
  it('18 goldens: props equal byte for byte once the web_plans boxes class is put back; the boxes class is the only change', () => {
    const ps = pairs(KEPT);
    expect(ps).toHaveLength(18);
    let boxes = 0;
    for (const [f, before, after] of ps) {
      const text = JSON.stringify(after.props);
      boxes += text.split(`"className":"${BOXES_NEW}"`).length - 1;
      const put = JSON.parse(text.split(`"className":"${BOXES_NEW}"`).join(`"className":"${BOXES_OLD}"`)) as Json;
      expect([f, put]).toEqual([f, before.props]);
    }
    // Measured on the regenerated goldens: two web_plans states draw the boxes (empty, partial); the other four draw no plans boxes (the plan text read six).
    expect(boxes).toBe(2);
  });
});
