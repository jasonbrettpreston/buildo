// Zod schemas mirroring Next.js API response types
// SPEC LINK: docs/specs/03-mobile/90_mobile_engineering_protocol.md §Zod Boundary
//
// Every fetch through apiClient.ts must parse the response through the
// relevant schema. A ZodError re-throws via the hook's `throwOnError: (err)
// => err instanceof ZodError` option — reaches the ErrorBoundary during
// render (schema drift is a contract bug, not a UX state). Network errors
// (ApiError/RateLimitError/NetworkError) stay in TanStack Query's `isError`
// state for inline handling (retry CTA / offline banner). This file is the
// single source of truth for what shape the mobile app will accept.
import { z } from 'zod';
import { CONTRACTS } from '@/constants/contracts';

// ---------------------------------------------------------------------------
// Shared score base (both lead types carry these fields)
// ---------------------------------------------------------------------------

const LeadScoreBaseSchema = z.object({
  lead_id: z.string(),
  distance_m: z.number(),
  proximity_score: z.number().nonnegative(),
  timing_score: z.number().nonnegative(),
  value_score: z.number().nonnegative(),
  opportunity_score: z.number().nonnegative(),
  relevance_score: z.number().nonnegative(),
  timing_confidence: z.enum(['high', 'medium', 'low']),
  opportunity_type: z.enum(['homeowner', 'newbuild', 'builder-led', 'unknown']),
  timing_display: z.string(),
  is_saved: z.boolean(),
});

// ---------------------------------------------------------------------------
// Permit lead
// ---------------------------------------------------------------------------

export const PermitLeadFeedItemSchema = LeadScoreBaseSchema.extend({
  lead_type: z.literal('permit'),
  permit_num: z.string().max(CONTRACTS.schema.permit_num_max),
  revision_num: z.string().max(CONTRACTS.schema.revision_num_max),
  status: z.string().nullable(),
  permit_type: z.string().nullable(),
  description: z.string().nullable(),
  street_num: z.string().nullable(),
  street_name: z.string().nullable(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  neighbourhood_name: z.string().nullable(),
  cost_tier: z.enum(['small', 'medium', 'large', 'major', 'mega']).nullable(),
  estimated_cost: z.number().nullable(),
  lifecycle_phase: z.string().nullable(),
  lifecycle_stalled: z.boolean(),
  target_window: z.enum(['bid', 'work']),
  competition_count: z.number().int().nonnegative(),
});

export type PermitLeadFeedItem = z.infer<typeof PermitLeadFeedItemSchema>;

// ---------------------------------------------------------------------------
// Builder lead
// ---------------------------------------------------------------------------

export const BuilderLeadFeedItemSchema = LeadScoreBaseSchema.extend({
  lead_type: z.literal('builder'),
  entity_id: z.number().int(),
  legal_name: z.string(),
  business_size: z.string().nullable(),
  primary_phone: z.string().nullable(),
  primary_email: z.string().nullable(),
  website: z.string().nullable(),
  photo_url: z.string().nullable(),
  active_permits_nearby: z.number().int().nonnegative(),
  avg_project_cost: z.number().nullable(),
});

export type BuilderLeadFeedItem = z.infer<typeof BuilderLeadFeedItemSchema>;

// ---------------------------------------------------------------------------
// CoA lead (WF3 #3, Spec 79 §7a Finding K, 2026-05-20 — Spec 91 §3 contract)
//
// Mirrors server CoaLeadFeedItem in src/features/leads/types.ts. is_saved +
// competition_count surface the read-path values from lead_views.lead_type='coa'
// (always false / 0 until the CoA-write WF lands because mig 070 CHECK blocks
// writes). bid_value is CoA-only in this WF (§10 fold #4); the permit-branch
// bid_value addition is queued as Finding H.
// ---------------------------------------------------------------------------

export const CoaLeadFeedItemSchema = LeadScoreBaseSchema.extend({
  lead_type: z.literal('coa'),
  application_number: z.string(),
  work_description: z.string().nullable(),
  street_num: z.string().nullable(),
  street_name: z.string().nullable(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  neighbourhood_name: z.string().nullable(),
  estimated_cost: z.number().nullable(),
  modeled_gfa_sqm: z.number().nullable(),
  lifecycle_phase: z.string().nullable(),
  lifecycle_stalled: z.boolean(),
  bid_value: z.number().nullable(),
  target_window: z.enum(['bid', 'work']).nullable(),
  predicted_start: z.string().nullable(),
});

export type CoaLeadFeedItem = z.infer<typeof CoaLeadFeedItemSchema>;

// ---------------------------------------------------------------------------
// Discriminated union: permit | builder | coa
// ---------------------------------------------------------------------------

export const LeadFeedItemSchema = z.discriminatedUnion('lead_type', [
  PermitLeadFeedItemSchema,
  BuilderLeadFeedItemSchema,
  CoaLeadFeedItemSchema,
]);

export type LeadFeedItem = z.infer<typeof LeadFeedItemSchema>;

// ---------------------------------------------------------------------------
// Feed cursor
//
// WF3 #3 Indep CRIT-1 fold: 'coa' added to the enum or any page where a CoA
// row is the last raw row would emit a next_cursor that fails this parse and
// crashes the feed via ErrorBoundary. Server `LeadFeedCursor.lead_type` and
// `cursor_lead_type` query-param enum mirror this change.
// ---------------------------------------------------------------------------

export const LeadFeedCursorSchema = z.object({
  score: z.number(),
  lead_type: z.enum(['permit', 'builder', 'coa']),
  lead_id: z.string(),
});

export type LeadFeedCursor = z.infer<typeof LeadFeedCursorSchema>;

// ---------------------------------------------------------------------------
// Full feed API response
// ---------------------------------------------------------------------------

export const LeadFeedResultSchema = z.object({
  data: z.array(LeadFeedItemSchema),
  meta: z.object({
    next_cursor: LeadFeedCursorSchema.nullable(),
    count: z.number().int().nonnegative().max(CONTRACTS.feed.max_limit),
    radius_km: z.number().nonnegative().max(CONTRACTS.geo.max_radius_km),
  }),
});

export type LeadFeedResult = z.infer<typeof LeadFeedResultSchema>;

// ---------------------------------------------------------------------------
// Flight Board item (Phase 5 — temporal CRM view per Spec 77)
// ---------------------------------------------------------------------------

export const FlightBoardItemSchema = z.object({
  permit_num: z.string(),
  revision_num: z.string(),
  address: z.string(),
  lifecycle_phase: z.string().nullable(),
  lifecycle_stalled: z.boolean(),
  predicted_start: z.string().nullable(), // ISO-8601 date string
  p25_days: z.number().nullable(),
  p75_days: z.number().nullable(),
  temporal_group: z.enum(['action_required', 'departing_soon', 'on_the_horizon']),
  // Spec 77 §3.2 + §3.3.1 — ISO 8601 timestamp from `permits.updated_at`,
  // drives the amber update flash via the `flightBoardSeenStore` MMKV map.
  updated_at: z.string(),
});

export type FlightBoardItem = z.infer<typeof FlightBoardItemSchema>;

export const FlightBoardResultSchema = z.object({
  data: z.array(FlightBoardItemSchema),
});

export type FlightBoardResult = z.infer<typeof FlightBoardResultSchema>;

// Flight Board Detail (Spec 77 §3.3.1 — single-permit cold-boot fallback).
// Identical shape to FlightBoardItem; aliased for callsite clarity.
export const FlightBoardDetailSchema = FlightBoardItemSchema;

export type FlightBoardDetail = z.infer<typeof FlightBoardDetailSchema>;

// ---------------------------------------------------------------------------
// Lead detail (Spec 91 §4.3.1 — single-lead detail screen contract)
// ---------------------------------------------------------------------------
// Mirrors `src/app/api/leads/detail/[id]/types.ts` LeadDetail interface
// byte-for-byte. is_saved was added by WF1-A Phase 1 (commit 657faf8) so
// the mobile SaveButton can render the optimistic-fill heart on cold-boot
// deep-link without depending on the feed cache.

export const LeadDetailLocationSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});

export const LeadDetailCostSchema = z.object({
  estimated: z.number().nullable(),
  tier: z.string().nullable(),
  range_low: z.number().nullable(),
  range_high: z.number().nullable(),
  modeled_gfa_sqm: z.number().nullable(),
  // served already converted by the API (fe.44: no conversion on the phone); optional so an older server still parses
  modeled_gfa_sqft: z.number().nullable().optional(),
});

export const LeadDetailNeighbourhoodSchema = z.object({
  name: z.string().nullable(),
  avg_household_income: z.number().nullable(),
  median_household_income: z.number().nullable(),
  period_of_construction: z.string().nullable(),
});

export const LeadDetailSchema = z.object({
  lead_id: z.string(),
  lead_type: z.enum(['permit', 'coa']),
  permit_num: z.string().nullable(),
  revision_num: z.string().nullable(),
  address: z.string(),
  location: LeadDetailLocationSchema.nullable(),
  work_description: z.string().nullable(),
  applicant: z.string().nullable(),
  lifecycle_phase: z.string().nullable(),
  lifecycle_stalled: z.boolean(),
  target_window: z.enum(['bid', 'work']).nullable(),
  opportunity_score: z.number().nullable(),
  competition_count: z.number().int().nonnegative(),
  predicted_start: z.string().nullable(),
  p25_days: z.number().nullable(),
  p75_days: z.number().nullable(),
  cost: LeadDetailCostSchema.nullable(),
  neighbourhood: LeadDetailNeighbourhoodSchema.nullable(),
  updated_at: z.string(),
  is_saved: z.boolean(),
});

export type LeadDetailLocation = z.infer<typeof LeadDetailLocationSchema>;
export type LeadDetailCost = z.infer<typeof LeadDetailCostSchema>;
export type LeadDetailNeighbourhood = z.infer<typeof LeadDetailNeighbourhoodSchema>;
export type LeadDetail = z.infer<typeof LeadDetailSchema>;

// ---------------------------------------------------------------------------
// Global search result (Phase 5 — FAB permit search per Spec 77 §3.1)
// ---------------------------------------------------------------------------

export const SearchResultItemSchema = z.object({
  permit_num: z.string(),
  revision_num: z.string(),
  address: z.string(),
  lifecycle_phase: z.string().nullable(),
  status: z.string().nullable(),
});

export type SearchResultItem = z.infer<typeof SearchResultItemSchema>;

export const SearchResultSchema = z.object({
  data: z.array(SearchResultItemSchema),
});

export type SearchResult = z.infer<typeof SearchResultSchema>;

// ---------------------------------------------------------------------------
// Consumer Parcel Cost Tool (Spec 100 §3 — mobile mirror of the server whitelist)
//
// Mirrors src/app/api/parcels/lookup/types.ts ConsumerParcelLookupResponse. The hook parses
// `raw.data` through ConsumerParcelLookupResultSchema. Tier-3 diagnostic `groups` are NOT part
// of the contract (Spec 100 §2.2); the server strips them and this schema never expects them.
// ---------------------------------------------------------------------------

export const ParcelCostLineSchema = z
  .object({
    total: z.number().nullable().optional(),
    per_sqm: z.number().nullable().optional(),
    area: z.number().nullable().optional(),
    area_confidence: z.string().nullable().optional(),
    norm_basis: z.string().nullable().optional(),
    fits: z.boolean().optional(),
  })
  .passthrough();
export type ParcelCostLine = z.infer<typeof ParcelCostLineSchema>;

// The menu is a record: `_schema_version` (number) + per-line objects. Values may also be a raw
// number/string (defensive — matches the server CostMenuSchema union).
export const ParcelCostMenuSchema = z.record(
  z.string(),
  z.union([ParcelCostLineSchema, z.number(), z.string()]),
);
export type ParcelCostMenu = z.infer<typeof ParcelCostMenuSchema>;

export const ParcelCostScalarsSchema = z.record(z.string(), z.number().nullable());
export const ParcelAreaHeadlinesSchema = z.record(
  z.string(),
  z.union([z.number(), z.string()]).nullable(),
);

export const ParcelNearbySummarySchema = z
  .object({
    headline: z.string(),
    basis: z.string(),
    coa_approval_rate: z.union([z.number(), z.string()]).nullable().optional(),
    typical_fsi: z.number().nullable().optional(),
    comp_fsi_basis: z.string().nullable().optional(),
  })
  .passthrough();

export const ParcelCoaProjectSchema = z.object({
  applicationNumber: z.string().nullable(),
  address: z.string().nullable(),
  status: z.string().nullable(),
  decision: z.string().nullable(),
  decisionDate: z.string().nullable(),
  hearingDate: z.string().nullable(),
  description: z.string().nullable(),
  projectType: z.string().nullable(),
  modeledGfaSqm: z.number().nullable(),
  estimatedCost: z.number().nullable(),
});
export type ParcelCoaProject = z.infer<typeof ParcelCoaProjectSchema>;

export const ParcelComparableBuildSchema = z.object({
  address: z.string().nullable(),
  lot_sqm: z.number().nullable(),
  frontage_m: z.number().nullable(),
  distance_m: z.number().nullable(),
  work_type: z.string().nullable(),
  permit_gfa_sqm: z.number().nullable(),
  permit_fsi: z.number().nullable(),
  storeys: z.number().nullable(),
  coa_decision: z.string().nullable(),
  build_ratio: z.number().nullable(),
  structure_family: z.string().nullable(),
});
export type ParcelComparableBuild = z.infer<typeof ParcelComparableBuildSchema>;

export const ParcelCompStatsSchema = z.object({
  compCount: z.number().nullable(),
  compDominantBuild: z.string().nullable(),
  compBuildRatioP50: z.number().nullable(),
  compFsiP50: z.number().nullable(),
  neighbourhoodId: z.number().nullable(),
  neighbourhoodCostPremium: z.number().nullable(),
});

export const ConsumerParcelSchema = z.object({
  costMenu: z.object({
    menu: ParcelCostMenuSchema.nullable(),
    scalars: ParcelCostScalarsSchema.nullable(),
  }),
  areas: ParcelAreaHeadlinesSchema,
  neighbourhood: z.object({
    summary: ParcelNearbySummarySchema.nullable(),
    compStats: ParcelCompStatsSchema,
    coaProjects: z.array(ParcelCoaProjectSchema),
    comparableBuilds: z.array(ParcelComparableBuildSchema).nullable(),
  }),
});
export type ConsumerParcel = z.infer<typeof ConsumerParcelSchema>;

export const ParcelMatchSchema = z.object({
  parcelId: z.string(),
  matchType: z.enum(['exact', 'typeahead', 'direct']),
  address: z.string(),
});
export const ParcelCandidateSchema = z.object({
  parcelId: z.string(),
  address: z.string(),
});

// MF-53 (Spec 100 §3.2 dated note 2026-11-11): the outcome name and the map block. Both OPTIONAL, and the map objects are plain (not
// .strict()), so a payload from an older server still parses and a server-added field never raises ParcelLookupSchemaError on an installed
// build (PLAN panel regression LOW-9). The client derivation in parcelSearchMatch.ts runs only when `resolution` is absent. Dated 2026-11-24
// (task-450 SEARCHFIX.2, Q19; prior text kept): that derivation is deleted; a payload without `resolution` reads as the server's no_match.
const LatLngSchema = z.object({ lat: z.number(), lng: z.number() });
const RingSchema = z.array(z.tuple([z.number(), z.number()]));
export const LotOutlineSchema = z.union([
  z.object({ type: z.literal('Polygon'), coordinates: z.array(RingSchema) }),
  z.object({ type: z.literal('MultiPolygon'), coordinates: z.array(z.array(RingSchema)) }),
]);
export const ParcelMapLotSchema = z.object({
  parcelId: z.string(),
  area: z.string().nullable(),
  frontage: z.string().nullable(),
  zoning: z.string().nullable(),
  centroid: LatLngSchema.nullable(),
  outline: LotOutlineSchema.nullable(),
  // SRCH.LOTCARD (RR-0284): optional so an older server still parses; absent reads as no footprint and no street.
  frontageStreet: z.string().nullable().optional(),
  hasFootprint: z.boolean().optional(),
});
export const ParcelLotMapSchema = z.object({
  address: z.string().nullable(),
  pin: LatLngSchema.nullable(),
  fit: z.object({ north: z.number(), south: z.number(), east: z.number(), west: z.number() }).nullable(),
  truncated: z.boolean(),
  lots: z.array(ParcelMapLotSchema),
  neighbours: z.array(z.object({ parcelId: z.string(), outline: LotOutlineSchema.nullable() })),
});
export type ParcelLotMap = z.infer<typeof ParcelLotMapSchema>;
export type LotOutline = z.infer<typeof LotOutlineSchema>;

// MF-48 Stage B (Spec 100 §3.2 dated note 2026-11-12; operator 2026-11-12 "Ball y", B-3 a): the report page VIEW the server builds through MF-57's
// core (the app never builds or rebuilds it). OPTIONAL and plain (not .strict()), the MF-53 form above, so an older server or a server-added field
// never raises ParcelLookupSchemaError on an installed build; the binding (ReportBinding.tsx) throws on any part or section it does not place.
// MF-83 (FE-41, FE-42): + kinds ref and drawing, and the optional option / ref / drawing members (the summary item's option id and role; the server-built lot view). Plain, as above.
const ReportDrawingSchema = z.object({ state: z.string(), outline: z.array(z.array(z.number())), edges: z.array(z.object({ class: z.string(), line: z.array(z.array(z.number())) })), envelope: z.array(z.array(z.number())).optional(), footprint: z.array(z.array(z.number())).optional() });
const ReportPagePartSchema = z.object({ role: z.string(), brief: z.string(), kind: z.enum(['value', 'content', 'pending', 'ref', 'drawing']), text: z.string(), option: z.string().optional(), ref: z.string().optional(), drawing: ReportDrawingSchema.optional() });
// task-485 (MF-130; plan section 3 "Response"; departure ruling 6): one option's main picture, the phone frame only (the phone always shows the phone-framed
// picture, RR-0986 (3)). The images record parses LENIENTLY: an entry that is not a phone picture (a bad entry, or a desktop-only entry the server sends
// for wide web screens) is dropped and the lookup is kept; the desktop member is read by the web only and is stripped here.
const ReportImageSchema = z.object({ asset_id: z.string(), alt: z.string(), caption: z.string(), src: z.string(), expires_at: z.string().optional() });
export type ReportImage = z.infer<typeof ReportImageSchema>;
const ReportImagesSchema = z.record(z.string(), z.unknown()).transform((r) => Object.fromEntries(Object.entries(r).flatMap(([k, v]) => {
  const p = ReportImageSchema.safeParse(v);
  return p.success ? [[k, p.data] as const] : [];
})) as Record<string, ReportImage>);
// task-525 (MF-135; plan C4 (d)): one option's signed concepts and their blueprints (at most five each, RR-0874). The record parses LENIENTLY: a bad concept
// or blueprint entry is dropped, an option left with none is dropped, and the lookup is kept (the binding then draws no gallery for it: fe.41).
const ReportBlueprintSchema = z.object({ asset_id: z.string(), alt: z.string(), src: z.string(), expires_at: z.string() });
const ReportConceptSchema = z.object({ asset_id: z.string(), alt: z.string(), src: z.string(), expires_at: z.string(), blueprints: z.array(z.unknown()) }).transform((c) => ({
  ...c, blueprints: c.blueprints.flatMap((b) => { const p = ReportBlueprintSchema.safeParse(b); return p.success ? [p.data] : []; }),
}));
export type ReportConcept = z.infer<typeof ReportConceptSchema>;
const ReportConceptsSchema = z.record(z.string(), z.unknown()).transform((r) => Object.fromEntries(Object.entries(r).flatMap(([k, v]) => {
  const list = Array.isArray(v) ? v.flatMap((c) => { const p = ReportConceptSchema.safeParse(c); return p.success ? [p.data] : []; }) : [];
  return list.length === 0 ? [] : [[k, list] as const];
})) as Record<string, ReportConcept[]>);
// task-525 (MF-135 C7, the label commit): a side picture is the images form plus its saved label places (strings only); the record parses LENIENTLY as the
// images record does: an entry that is not a phone picture with valid labels is dropped and the lookup is kept.
const ReportSideLabelSchema = z.object({ across: z.string(), down: z.string(), anchor: z.string(), from_across: z.string().optional(), from_down: z.string().optional(), to_across: z.string().optional(), to_down: z.string().optional() });
const ReportSideSchema = ReportImageSchema.extend({ labels: z.object({ storeys: ReportSideLabelSchema.optional(), height: ReportSideLabelSchema.optional(), wall: ReportSideLabelSchema.optional() }).optional() });
const ReportSidesSchema = z.record(z.string(), z.unknown()).transform((r) => Object.fromEntries(Object.entries(r).flatMap(([k, v]) => {
  const p = ReportSideSchema.safeParse(v);
  return p.success ? [[k, p.data] as const] : [];
})) as Record<string, z.infer<typeof ReportSideSchema>>);
// task-556 (MF-144, PLAN-556-v5 sections 3.3 and 3.7): the house value of the page view (the stepper list the server built, its start index, the footprint
// minimum), plain (a server-added key is stripped); one that fails to parse is dropped and the lookup is kept, as a bad side is dropped above.
export const ReportHouseSchema = z.object({ storeys: z.array(z.object({ value: z.number(), label: z.string() })).min(1), start: z.number().int().nonnegative(), footprint_min_sqft: z.number() });
export type ReportHouse = z.infer<typeof ReportHouseSchema>;
const ReportHouseLenientSchema = z.unknown().optional().transform((v): ReportHouse | undefined => {
  if (v === undefined) return undefined;
  const p = ReportHouseSchema.safeParse(v);
  return p.success && p.data.storeys[p.data.start] !== undefined ? p.data : undefined;
});
// task-557 (MF-145, PLAN-557-v2 section 2.6; scope ruling point 5): the option section's chip category, plain and lenient in the house form above: a value
// that is not a string reads undefined and the section is kept.
const ReportCategoryLenientSchema = z.unknown().optional().transform((v): string | undefined => (typeof v === 'string' ? v : undefined));
// task-557 (MF-145, PLAN-557-v2 section 2.6; scope ruling point 5): the chip counts the server made, plain (an extra item key is stripped); the whole value
// parses or reads undefined (one bad item drops it) and the lookup is kept. The phone counts nothing and does not check the length or order (the server does).
export const ReportCountsSchema = z.array(z.object({ category: z.string(), word: z.string(), count: z.number().int().nonnegative(), locked: z.boolean() }));
export type ReportCounts = z.infer<typeof ReportCountsSchema>;
const ReportCountsLenientSchema = z.unknown().optional().transform((v): ReportCounts | undefined => {
  if (v === undefined) return undefined;
  const p = ReportCountsSchema.safeParse(v);
  return p.success ? p.data : undefined;
});
// task-574 (MF-161, ADOPT.LOTSET; RR-1346, RR-1348 item 2): the per-option scene facts (corner and lane as drawn booleans, the nearest storeys set, the roof
// form). Lenient as counts: a malformed value is dropped whole and the view kept, so the saved picture stays (fe.42 fallback).
const ReportScenesSchema = z.record(z.string(), z.object({ corner: z.boolean(), lane: z.boolean(), storeys: z.number().int().nullable(), roof: z.string().nullable() }));
export type ReportScenes = z.infer<typeof ReportScenesSchema>;
const ReportScenesLenientSchema = z.unknown().optional().transform((v): ReportScenes | undefined => {
  if (v === undefined) return undefined;
  const p = ReportScenesSchema.safeParse(v);
  return p.success ? p.data : undefined;
});
/** task-556: the 200 of POST /api/parcels/house-details (route.ts HouseDetailsEntryResponseSchema, the stored entry view), plain. */
export const HouseDetailsEntryResponseSchema = z.object({
  house_details: z.object({ footprint_m2: z.number(), footprint_display: z.string(), storeys: z.number(), basement: z.enum(['none', 'unfinished', 'finished']), entered_at: z.string(), entered_at_display: z.string(), source: z.literal('user') }),
});
export const ReportPageViewSchema = z.object({
  target: z.string(),
  layout: z.object({ details: z.string(), details_view: z.string().optional() }), // MF-83 (FE-43)
  sections: z.array(
    z.object({
      kind: z.string(),
      id: z.string(),
      scenario: z.string().optional(),
      category: ReportCategoryLenientSchema, // task-557 (MF-145): the option section's chip category; a non-string is dropped, the section kept
      ad: z.object({ field: z.string(), slot: z.string(), value: z.string(), disclosure: z.string() }).optional(),
      parts: z.array(ReportPagePartSchema),
    }),
  ),
  images: ReportImagesSchema.optional(), // task-485 (MF-130)
  concepts: ReportConceptsSchema.optional(), // task-525 (MF-135)
  sides: ReportSidesSchema.optional(), // task-525 (MF-135; plan C7): the From the side pictures, parsed leniently in the images form (phone frame only), with their labels
  house: ReportHouseLenientSchema, // task-556 (MF-144): the house details form's value, sent only while the form is open; a bad one is dropped (no form), the lookup kept
  scenes: ReportScenesLenientSchema, // task-574 (MF-161): the per-option scene facts; a bad value is dropped whole, the lookup kept
  counts: ReportCountsLenientSchema, // task-557 (MF-145): the chip counts the server made; a bad value is dropped whole, the lookup kept
});

// SEMI-B (Spec 78 O-4 + the doubt rule; operator "semi all y" / "semi ask a", 2026-11-13): mirrors src/app/api/parcels/lookup/types.ts
// ConsumerLotFormSchema. Optional and nullable: an older server omits it and the app then never asks.
// Dated 2026-11-24 (task-450 SEARCHFIX.2, L1; GROUNDER-B D1; prior text kept: the object ended in .strict()): plain, the MF-53 form above, so a
// server-added field never raises ParcelLookupSchemaError on an installed build. The closed enum lists stay.
export const ParcelLotFormSchema = z.object({
  detected: z.enum(['semi_half', 'detached']),
  basis: z.enum(['o4_two_parcel_abut', 'doubt_multi_parcel_abut', 'o4_not_met']),
  unsure: z.boolean(),
});
export type ParcelLotForm = z.infer<typeof ParcelLotFormSchema>;

// task-267 LOAD.2 (PLAN-267-v2 step 3; X-4 a): the fast read's What we checked view, the phone's Zod mirror of src/app/api/parcels/lookup/types.ts
// CheckedViewSchema (Spec 90 §13). Plain, the MF-53 form above, so a server-added field never raises ParcelLookupSchemaError; href is nullable (always
// null from this server). An older server that sends no whatWeChecked parses to undefined, and the screen then shows no lines and the spinner.
export const CheckedViewSchema = z.object({
  summary: z.string(),
  groups: z.array(z.object({ key: z.string(), lines: z.array(z.object({ key: z.string(), text: z.string(), verb: z.string(), delay_ms: z.number(), done_ms: z.number() })) })),
  dates: z.object({ text: z.string(), delay_ms: z.number() }).optional(),
  skip: z.object({ text: z.string(), after_ms: z.number() }),
  ready: z.object({ text: z.string(), at_ms: z.number() }),
  open: z.object({ text: z.string() }),
  min_ms: z.number(),
  paced: z.boolean(),
  href: z.string().nullable(),
  // task-574 (MF-161; RR-1346 answers 6 and 7): the lot's corner and lane (null = no centreline stamp); optional, so an older server still parses.
  lot: z.object({ corner: z.boolean().nullable(), lane: z.boolean().nullable() }).optional(),
});
export type CheckedView = z.infer<typeof CheckedViewSchema>;

export const ConsumerParcelLookupResultSchema = z.object({
  match: ParcelMatchSchema.nullable(),
  candidates: z.array(ParcelCandidateSchema),
  warnings: z.array(z.string()),
  parcel: ConsumerParcelSchema.nullable(),
  resolution: z.enum(['unique', 'text_candidates', 'multi_parcel', 'unlinked', 'no_match']).optional(),
  map: ParcelLotMapSchema.nullable().optional(),
  page: ReportPageViewSchema.nullable().optional(),
  lotForm: ParcelLotFormSchema.nullable().optional(),
  whatWeChecked: CheckedViewSchema.nullable().optional(), // task-267: the fast read's checked view
});
export type ConsumerParcelLookupResult = z.infer<typeof ConsumerParcelLookupResultSchema>;
export type ParcelMatch = z.infer<typeof ParcelMatchSchema>;
export type ParcelCandidate = z.infer<typeof ParcelCandidateSchema>;

// SRCH.A6 (task-320; RR-0307): GET /api/parcels/entitlement (contract_parcels_entitlement, src/app/api/parcels/entitlement/types.ts). A plain object, not
// .strict(): the contract is additive_only because an installed app does not redeploy with the server. Every field is null when the user holds no plan.
export const ParcelToolEntitlementSchema = z.object({
  status: z.string().nullable(),
  reportsUsed: z.number().int().nonnegative().nullable(),
  reportsLimit: z.number().int().positive().nullable(),
  reportsLeft: z.number().int().nonnegative().nullable(),
  reportsLimitReached: z.boolean().nullable(),
  resetsOn: z.string().datetime().nullable(),
  resetsOnDisplay: z.string().nullable(),
});
export type ParcelToolEntitlement = z.infer<typeof ParcelToolEntitlementSchema>;
