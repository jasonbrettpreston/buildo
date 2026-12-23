/** @jest-environment node */
// Jest tests — Zod schema parsing for all API response types (Phase 2)
// SPEC LINK: docs/specs/03-mobile/90_mobile_engineering_protocol.md §Zod Boundary
import {
  PermitLeadFeedItemSchema,
  BuilderLeadFeedItemSchema,
  LeadFeedItemSchema,
  LeadFeedResultSchema,
} from '@/lib/schemas';
import { ZodError } from 'zod';

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const validPermitLead = {
  lead_id: 'permit-23-145678-BLD--01',
  lead_type: 'permit',
  distance_m: 500,
  proximity_score: 25,
  timing_score: 20,
  value_score: 15,
  opportunity_score: 15,
  relevance_score: 75,
  timing_confidence: 'high',
  opportunity_type: 'homeowner',
  timing_display: '2–4 weeks',
  is_saved: false,
  permit_num: '23 145678 BLD',
  revision_num: '01',
  status: 'Permit Issued',
  permit_type: 'Residential',
  description: 'Detached house addition',
  street_num: '123',
  street_name: 'Main St',
  latitude: 43.65,
  longitude: -79.38,
  neighbourhood_name: 'Annex',
  cost_tier: 'medium',
  estimated_cost: 75000,
  lifecycle_phase: 'structural',
  lifecycle_stalled: false,
  target_window: 'bid',
  competition_count: 0,
};

const validBuilderLead = {
  lead_id: 'builder-42',
  lead_type: 'builder',
  distance_m: 800,
  proximity_score: 20,
  timing_score: 18,
  value_score: 12,
  opportunity_score: 10,
  relevance_score: 60,
  timing_confidence: 'medium',
  opportunity_type: 'newbuild',
  timing_display: '4–8 weeks',
  is_saved: true,
  entity_id: 42,
  legal_name: 'ABC Construction Inc.',
  business_size: 'medium',
  primary_phone: '416-555-1234',
  primary_email: null,
  website: null,
  photo_url: null,
  active_permits_nearby: 3,
  avg_project_cost: 250000,
};

// ---------------------------------------------------------------------------
// PermitLeadFeedItemSchema
// ---------------------------------------------------------------------------

describe('PermitLeadFeedItemSchema', () => {
  it('parses a valid permit lead', () => {
    expect(PermitLeadFeedItemSchema.safeParse(validPermitLead).success).toBe(true);
  });

  it('infers lead_type as literal "permit"', () => {
    const result = PermitLeadFeedItemSchema.parse(validPermitLead);
    expect(result.lead_type).toBe('permit');
  });

  it('accepts null for all nullable fields', () => {
    const payload = {
      ...validPermitLead,
      neighbourhood_name: null,
      cost_tier: null,
      estimated_cost: null,
      lifecycle_phase: null,
      status: null,
      permit_type: null,
      description: null,
      street_num: null,
      street_name: null,
      latitude: null,
      longitude: null,
    };
    expect(PermitLeadFeedItemSchema.safeParse(payload).success).toBe(true);
  });

  it('rejects missing opportunity_score with a field-level Zod issue', () => {
    const { opportunity_score: _omit, ...withoutScore } = validPermitLead as Record<string, unknown>;
    const result = PermitLeadFeedItemSchema.safeParse(withoutScore);
    expect(result.success).toBe(false);
    if (!result.success) {
      const issue = result.error.issues.find(i => i.path.includes('opportunity_score'));
      expect(issue).toBeDefined();
    }
  });

  it('rejects lifecycle_stalled as a string instead of boolean', () => {
    const result = PermitLeadFeedItemSchema.safeParse({ ...validPermitLead, lifecycle_stalled: 'yes' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid timing_confidence value', () => {
    const result = PermitLeadFeedItemSchema.safeParse({ ...validPermitLead, timing_confidence: 'very-high' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid cost_tier value', () => {
    const result = PermitLeadFeedItemSchema.safeParse({ ...validPermitLead, cost_tier: 'gigantic' });
    expect(result.success).toBe(false);
  });

  it('parses target_window: "bid" and "work"', () => {
    expect(PermitLeadFeedItemSchema.safeParse({ ...validPermitLead, target_window: 'bid' }).success).toBe(true);
    expect(PermitLeadFeedItemSchema.safeParse({ ...validPermitLead, target_window: 'work' }).success).toBe(true);
  });

  it('rejects invalid target_window value', () => {
    const result = PermitLeadFeedItemSchema.safeParse({ ...validPermitLead, target_window: 'work_window' });
    expect(result.success).toBe(false);
  });

  it('parses competition_count of 0 and positive integers', () => {
    expect(PermitLeadFeedItemSchema.safeParse({ ...validPermitLead, competition_count: 0 }).success).toBe(true);
    expect(PermitLeadFeedItemSchema.safeParse({ ...validPermitLead, competition_count: 5 }).success).toBe(true);
  });

  it('rejects negative competition_count', () => {
    const result = PermitLeadFeedItemSchema.safeParse({ ...validPermitLead, competition_count: -1 });
    expect(result.success).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// BuilderLeadFeedItemSchema
// ---------------------------------------------------------------------------

describe('BuilderLeadFeedItemSchema', () => {
  it('parses a valid builder lead', () => {
    expect(BuilderLeadFeedItemSchema.safeParse(validBuilderLead).success).toBe(true);
  });

  it('rejects negative active_permits_nearby', () => {
    const result = BuilderLeadFeedItemSchema.safeParse({ ...validBuilderLead, active_permits_nearby: -1 });
    expect(result.success).toBe(false);
  });

  it('accepts null for nullable contact fields', () => {
    const payload = {
      ...validBuilderLead,
      primary_phone: null,
      website: null,
      photo_url: null,
      avg_project_cost: null,
      business_size: null,
    };
    expect(BuilderLeadFeedItemSchema.safeParse(payload).success).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// LeadFeedItemSchema — discriminated union
// ---------------------------------------------------------------------------

describe('LeadFeedItemSchema (discriminated union)', () => {
  it('routes lead_type: "permit" to the permit branch', () => {
    const result = LeadFeedItemSchema.parse(validPermitLead);
    expect(result.lead_type).toBe('permit');
  });

  it('routes lead_type: "builder" to the builder branch', () => {
    const result = LeadFeedItemSchema.parse(validBuilderLead);
    expect(result.lead_type).toBe('builder');
  });

  it('rejects an unknown lead_type', () => {
    const result = LeadFeedItemSchema.safeParse({ ...validPermitLead, lead_type: 'coa' });
    expect(result.success).toBe(false);
  });

  it('rejects an empty object', () => {
    expect(LeadFeedItemSchema.safeParse({}).success).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// LeadFeedResultSchema — full API response
// ---------------------------------------------------------------------------

describe('LeadFeedResultSchema', () => {
  it('parses a feed response with mixed permit + builder leads', () => {
    const payload = {
      data: [validPermitLead, validBuilderLead],
      meta: { next_cursor: null, count: 2, radius_km: 10 },
    };
    expect(LeadFeedResultSchema.safeParse(payload).success).toBe(true);
  });

  it('parses a feed response with a non-null cursor', () => {
    const payload = {
      data: [],
      meta: {
        next_cursor: { score: 75, lead_type: 'permit', lead_id: 'permit-123--01' },
        count: 0,
        radius_km: 10,
      },
    };
    expect(LeadFeedResultSchema.safeParse(payload).success).toBe(true);
  });

  it('rejects an empty object — missing data + meta', () => {
    expect(LeadFeedResultSchema.safeParse({}).success).toBe(false);
  });

  it('ZodError has .issues array with path + message on parse failure', () => {
    expect(() => LeadFeedResultSchema.parse({})).toThrow(ZodError);
    try {
      LeadFeedResultSchema.parse({});
    } catch (err) {
      expect(err).toBeInstanceOf(ZodError);
      if (err instanceof ZodError) {
        expect(Array.isArray(err.issues)).toBe(true);
        expect(err.issues.length).toBeGreaterThan(0);
        expect(err.issues[0]).toHaveProperty('path');
        expect(err.issues[0]).toHaveProperty('message');
      }
    }
  });
});

// ---------------------------------------------------------------------------
// AuthGate — useRootNavigationState guard (regression)
// SPEC LINK: docs/specs/03-mobile/90_mobile_engineering_protocol.md §3.2
// ---------------------------------------------------------------------------
// Static source assertion: guards that router.replace() is never called before
// Expo Router's navigation container is ready. Removing the guard causes a
// "Attempted to navigate before mounting the RootLayout" crash on cold start.

describe('AuthGate — useRootNavigationState guard (regression)', () => {
  // Spec 99 §9.6: the routing decision was lifted from AuthGate's useEffect
  // into a pure function `decideAuthGateRoute(input)` so the matrix can be
  // unit-tested directly (mobile/__tests__/authGate.test.ts). These static-
  // source grep assertions now check BOTH files:
  //   - `_layout.tsx` still imports useRootNavigationState + sets the latch
  //   - `decideAuthGateRoute.ts` early-returns on !isNavigationReady before
  //     emitting any { kind: 'navigate' } decision
  // The behavior assertions (unauthenticated → /(auth)/sign-in, etc.) are
  // now covered with input/output precision in authGate.test.ts; this
  // regression suite remains as a structural guard on the file split.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const fs = require('fs') as typeof import('fs');
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const path = require('path') as typeof import('path');
  const layoutSrc: string = fs.readFileSync(
    path.resolve(__dirname, '../app/_layout.tsx'),
    'utf-8',
  );
  const decideSrc: string = fs.readFileSync(
    path.resolve(__dirname, '../src/lib/auth/decideAuthGateRoute.ts'),
    'utf-8',
  );

  it('imports useRootNavigationState from expo-router (in _layout.tsx)', () => {
    expect(layoutSrc).toContain('useRootNavigationState');
  });

  it('guards routing via isNavigationReady before any navigate decision', () => {
    // _layout.tsx still latches isNavigationReady from rootNavigationState?.key.
    expect(layoutSrc).toContain('setNavigationReady(true)');
    // decideAuthGateRoute.ts early-returns wait on !isNavigationReady BEFORE
    // any navigate decision — the literal predicate moved here in §9.6.
    expect(decideSrc).toContain("if (!input.isNavigationReady) return { kind: 'wait' }");
  });

  it('latches navigation-ready off rootNavigationState?.key (in _layout.tsx)', () => {
    expect(layoutSrc).toContain('[rootNavigationState?.key]');
  });

  it('routes unauthenticated users to /(auth)/sign-in (not /login)', () => {
    // Spec 93 §5 Step 3 + Spec 99 §5.3 Branch 1: the literal `to` value lives
    // in decideAuthGateRoute.ts after the §9.6 lift. _layout.tsx now does
    // `router.replace(decision.to)` (no literal route string for this branch).
    expect(decideSrc).toContain("to: '/(auth)/sign-in'");
    expect(decideSrc).not.toContain("'/login'");
    expect(layoutSrc).not.toContain("'/login'");
  });

  // Spec 99 §6.4 + §9.6 amendment (Gemini WF2 §9.6+§9.7 review F6): currentStep
  // MUST be read lazily via `useOnboardingStore.getState().currentStep` inside
  // the routing-effect closure — NEVER subscribed via `useStore((s) => s.currentStep)`.
  // Subscribing was the root cause of incident #1 (the 3727ceb render loop).
  // The pure-function unit tests in authGate.test.ts pass currentStep as a
  // static input — they CANNOT detect a regression that re-introduces the
  // subscription pattern in _layout.tsx. This static-source assertion fills
  // the gap.
  it('AuthGate reads currentStep via lazy getState (not via selector subscription)', () => {
    // The lazy-read pattern must be present.
    expect(layoutSrc).toMatch(/useOnboardingStore\s*\.\s*getState\s*\(\s*\)\s*\.\s*currentStep/);
    // The selector-subscription pattern (which caused incident #1) must NOT
    // be present in any form.
    expect(layoutSrc).not.toMatch(
      /useOnboardingStore\s*\(\s*\(\s*s\s*\)\s*=>\s*s\s*\.\s*currentStep\s*\)/,
    );
  });
});

// task-450 SEARCHFIX.2 AC3 (fold section 2 line 47, finding L1; GROUNDER-B D1): the lookup's additive rule (schemas.ts "a server-added field never raises
// ParcelLookupSchemaError on an installed build") now holds for the lot form too: one extra field parses. The closed enum lists stay.
describe('ParcelLotFormSchema — additive, closed enums', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { ParcelLotFormSchema, ConsumerParcelLookupResultSchema } = require('@/lib/schemas') as typeof import('@/lib/schemas');
  const lotForm = { detected: 'semi_half', basis: 'doubt_multi_parcel_abut', unsure: true, extra: 1 };

  it('a lot form with one extra field parses', () => {
    expect(ParcelLotFormSchema.parse(lotForm)).toMatchObject({ detected: 'semi_half', basis: 'doubt_multi_parcel_abut', unsure: true });
  });

  it('a lookup result with that lot form parses', () => {
    const result = { match: null, candidates: [], warnings: [], parcel: null, resolution: 'no_match', lotForm };
    expect(ConsumerParcelLookupResultSchema.parse(result).lotForm).toMatchObject({ detected: 'semi_half', unsure: true });
  });

  it('the closed enums stay: an unknown detected value still throws', () => {
    expect(() => ParcelLotFormSchema.parse({ ...lotForm, detected: 'triplex' })).toThrow(ZodError);
  });
});

// task-556 (MF-144, PLAN-556-v5 sections 3.3, 3.7 and 5 TC6): the page view's house value (sent only while the form is open) parses as optional and plain;
// a house that fails to parse is dropped (no form) and the lookup is kept, as a bad side is dropped. The 200 of the house details route parses.
describe('task-556 the house value and the house details 200', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { ReportPageViewSchema, HouseDetailsEntryResponseSchema } = require('@/lib/schemas') as typeof import('@/lib/schemas');
  const VIEW = { target: 'mobile', layout: { details: 'collapsed' }, sections: [] };
  const HOUSE = { storeys: [{ value: 0.5, label: '0.5' }, { value: 1, label: '1' }], start: 1, footprint_min_sqft: 100 };
  it('absent: parses with no house; present: kept as sent', () => {
    expect(ReportPageViewSchema.parse(VIEW).house).toBeUndefined();
    expect(ReportPageViewSchema.parse({ ...VIEW, house: HOUSE }).house).toEqual(HOUSE);
  });
  it('a house that fails to parse is dropped and the view kept', () => {
    for (const bad of [{ ...HOUSE, start: 'x' }, { ...HOUSE, storeys: [{ value: '1' }] }, { ...HOUSE, storeys: [] }, 'house']) {
      const v = ReportPageViewSchema.parse({ ...VIEW, house: bad });
      expect(v.house).toBeUndefined();
      expect(v.sections).toEqual([]);
    }
  });
  it('plain: a server-added key is stripped, never a parse failure (the MF-53 form)', () => {
    expect(ReportPageViewSchema.parse({ ...VIEW, house: { ...HOUSE, extra: 1 } }).house).toEqual(HOUSE);
  });
  it('the 200 body parses; a body without house_details does not', () => {
    const hd = { footprint_m2: 94.76, footprint_display: '1,020 sq ft', storeys: 2, basement: 'finished', entered_at: '2026-12-21T12:00:00.000Z', entered_at_display: '21 Dec 2026', source: 'user' };
    expect(HouseDetailsEntryResponseSchema.safeParse({ house_details: hd }).success).toBe(true);
    expect(HouseDetailsEntryResponseSchema.safeParse({}).success).toBe(false);
  });
});

// task-557 (MF-145 C1; PLAN-557-v2 sections 2.6 and 12 rows 17 and 42; scope ruling point 5: plain and lenient on the phone, the rule above
// ReportPageViewSchema): a section's category parses leniently (a non-string is dropped, the section and the view kept), and the phone schema strips a
// section key it does not know, so an older phone keeps reading a newer server.
describe('task-557 the section category on the phone view (C1)', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { ReportPageViewSchema } = require('@/lib/schemas') as typeof import('@/lib/schemas');
  const SEC = { kind: 'option', id: 'o1', parts: [] };
  const VIEW = { target: 'mobile', layout: { details: 'collapsed' } };
  it('T17 a section with category keeps it; a non-string category is dropped and the section and the view kept', () => {
    expect(ReportPageViewSchema.parse({ ...VIEW, sections: [{ ...SEC, category: 'nb' }] }).sections[0]?.category).toBe('nb');
    for (const bad of [1, null, ['nb', 'rent'], { id: 'nb' }]) {
      const v = ReportPageViewSchema.parse({ ...VIEW, sections: [{ ...SEC, category: bad }] });
      expect(v.sections).toHaveLength(1);
      expect(v.sections[0]?.id).toBe('o1');
      expect(v.sections[0]?.category).toBeUndefined();
    }
  });
  it('T42 (C1 half, a survive lock) an unknown section key is stripped and the view kept', () => {
    const v = ReportPageViewSchema.parse({ ...VIEW, sections: [{ ...SEC, roof_forms: 2 }] });
    expect(v.sections[0]).toEqual(SEC);
  });
});

// task-557 (MF-145 C2; PLAN-557-v2 sections 2.6 and 12 rows 34, 35 and 42; scope ruling point 5): the counts the server made parse whole or not at all on
// the phone (plain and lenient, the house form): absent reads undefined, one bad item drops the whole value and the view is kept, an extra item key is
// stripped. The phone counts nothing: it keeps what the server sent. The binding draws a view carrying counts and category without a throw.
describe('task-557 the counts on the phone view (C2)', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { ReportPageViewSchema } = require('@/lib/schemas') as typeof import('@/lib/schemas');
  const VIEW = { target: 'mobile', layout: { details: 'collapsed' }, sections: [] };
  const COUNTS = [
    { category: 'nb', word: 'New Build', count: 4, locked: false },
    { category: 'ren', word: 'Renovate Existing', count: 6, locked: true },
    { category: 'rent', word: 'Rental Build', count: 2, locked: false },
  ];
  it('T34 absent reads undefined; a valid value is kept as sent', () => {
    expect(ReportPageViewSchema.parse(VIEW).counts).toBeUndefined();
    expect(ReportPageViewSchema.parse({ ...VIEW, counts: COUNTS }).counts).toEqual(COUNTS);
  });
  it('T34 a malformed value is dropped whole and the view kept: a count as a string, locked missing, not an array, item 2 of 3 with a string count', () => {
    const [nb, ren, rent] = COUNTS as unknown as [Record<string, unknown>, Record<string, unknown>, Record<string, unknown>];
    const noLock = Object.fromEntries(Object.entries(nb).filter(([k]) => k !== 'locked'));
    for (const bad of [[{ ...nb, count: '4' }, ren, rent], [noLock, ren, rent], { nb: 4 }, [nb, { ...ren, count: '6' }, rent]]) {
      const v = ReportPageViewSchema.parse({ ...VIEW, counts: bad });
      expect(v.counts).toBeUndefined();
      expect(v.target).toBe('mobile');
    }
  });
  it('T34 a two-item array that parses is kept (the server closes the length and order); an extra item key is stripped', () => {
    expect(ReportPageViewSchema.parse({ ...VIEW, counts: COUNTS.slice(0, 2) }).counts).toEqual(COUNTS.slice(0, 2));
    expect(ReportPageViewSchema.parse({ ...VIEW, counts: COUNTS.map((c) => ({ ...c, extra: 1 })) }).counts).toEqual(COUNTS);
  });
  it('T42 (C2 half, a survive lock) an unknown top-level key beside counts is stripped and the view kept', () => {
    const v = ReportPageViewSchema.parse({ ...VIEW, counts: COUNTS, planted_key: { a: 1 } }) as Record<string, unknown>;
    expect('planted_key' in v).toBe(false);
    expect(v.counts).toEqual(COUNTS);
  });
  it('T35 reportProps over the page_v21 view with counts and a category on every option section draws without a throw', () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require('node:fs') as typeof import('node:fs');
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const path = require('node:path') as typeof import('node:path');
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { reportProps } = require('@/components/surfaces/ReportBinding') as typeof import('@/components/surfaces/ReportBinding');
    const g = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'src/tests/fixtures/report-page/props/page_v21.mobile.json'), 'utf8')) as { view: { sections: Array<Record<string, unknown>> } };
    const view = { ...g.view, counts: COUNTS, sections: g.view.sections.map((s) => (s.kind === 'option' ? { ...s, category: 'nb' } : s)) };
    const parsed = ReportPageViewSchema.parse(view);
    expect(parsed.counts).toEqual(COUNTS);
    expect(() => reportProps(parsed as unknown as Parameters<typeof reportProps>[0])).not.toThrow();
  });
});

// task-574 (MF-161, ADOPT.LOTSET; RR-1346): the fast read's checked view carries the lot's corner and lane (optional, so an older server still parses),
// and the page carries per-option scene facts (optional; a bad value is dropped whole, the saved picture then stays).
describe('task-574 the checked lot and the page scenes', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { CheckedViewSchema, ReportPageViewSchema } = require('@/lib/schemas') as typeof import('@/lib/schemas');
  const CHECKED = {
    summary: 's', groups: [], skip: { text: 'Skip', after_ms: 0 }, ready: { text: 'r', at_ms: 1 }, open: { text: 'o' }, min_ms: 2, paced: true, href: null,
  };
  const field = (v: unknown, k: string): unknown => (v as Record<string, unknown>)[k];
  const VIEW = { target: 'mobile', layout: { details: 'collapsed' }, sections: [] };
  it('T6 the checked view parses with and without lot; each flag is boolean or null', () => {
    expect(field(CheckedViewSchema.parse(CHECKED), 'lot')).toBeUndefined();
    for (const lot of [{ corner: true, lane: false }, { corner: null, lane: null }, { corner: false, lane: true }]) expect(field(CheckedViewSchema.parse({ ...CHECKED, lot }), 'lot')).toEqual(lot);
    expect(() => CheckedViewSchema.parse({ ...CHECKED, lot: { corner: 'yes', lane: null } })).toThrow();
  });
  it('T6 scenes are optional on the page; a valid value is kept, a malformed one dropped whole and the view kept', () => {
    const SCENES = { o1: { corner: true, lane: false, storeys: 2, roof: 'pitched' }, o7: { corner: false, lane: false, storeys: null, roof: null } };
    expect(field(ReportPageViewSchema.parse(VIEW), 'scenes')).toBeUndefined();
    expect(field(ReportPageViewSchema.parse({ ...VIEW, scenes: SCENES }), 'scenes')).toEqual(SCENES);
    const v = ReportPageViewSchema.parse({ ...VIEW, scenes: { o1: { corner: 'x', lane: false, storeys: 2, roof: null } } });
    expect(field(v, 'scenes')).toBeUndefined();
    expect(v.target).toBe('mobile');
  });
});
