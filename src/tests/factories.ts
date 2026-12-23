// SPEC LINK: docs/specs/00-architecture/01_database_schema.md
import type {
  Permit,
  RawPermitRecord,
  Trade,
  TradeMatch,
  TradeMappingRule,
  Entity,
  EntityProject,
  SyncRun,
  PermitChange,
  ProductGroup,
  ProductMatch,
  Inspection,
  LeadView,
  CostEstimate,
  InspectionStageMapRow,
  UserProfile,
} from '@/lib/permits/types';
import type { Parcel } from '@/lib/parcels/types';
import type { Neighbourhood } from '@/lib/neighbourhoods/types';
import type { DataQualitySnapshot } from '@/lib/quality/types';
import type { BuildingFootprint, ParcelBuilding } from '@/lib/massing/types';

export function createMockRawPermit(
  overrides: Partial<RawPermitRecord> = {}
): RawPermitRecord {
  return {
    PERMIT_NUM: '24 101234',
    REVISION_NUM: '01',
    PERMIT_TYPE: 'Building',
    STRUCTURE_TYPE: 'Small Residential',
    WORK: 'Interior Alterations',
    STREET_NUM: '123',
    STREET_NAME: 'QUEEN',
    STREET_TYPE: 'ST',
    STREET_DIRECTION: 'W',
    CITY: 'TORONTO',
    POSTAL: 'M5V 2A1',
    GEO_ID: '1234567',
    BUILDING_TYPE: 'Row House',
    CATEGORY: 'Permit',
    APPLICATION_DATE: '2024-01-15T00:00:00.000',
    ISSUED_DATE: '2024-03-01T00:00:00.000',
    COMPLETED_DATE: '',
    STATUS: 'Issued',
    DESCRIPTION: 'Interior renovation including new plumbing and electrical work',
    EST_CONST_COST: '150000',
    BUILDER_NAME: 'ACME CONSTRUCTION INC',
    OWNER: 'JOHN DOE',
    DWELLING_UNITS_CREATED: '0',
    DWELLING_UNITS_LOST: '0',
    WARD: '10',
    COUNCIL_DISTRICT: 'Toronto Centre',
    CURRENT_USE: 'Residential',
    PROPOSED_USE: 'Residential',
    HOUSING_UNITS: '1',
    STOREYS: '2',
    ...overrides,
  };
}

export function createMockPermit(overrides: Partial<Permit> = {}): Permit {
  return {
    permit_num: '24 101234',
    revision_num: '01',
    permit_type: 'Building',
    structure_type: 'Small Residential',
    work: 'Interior Alterations',
    street_num: '123',
    street_name: 'QUEEN',
    street_type: 'ST',
    street_direction: 'W',
    city: 'TORONTO',
    postal: 'M5V 2A1',
    geo_id: '1234567',
    building_type: 'Row House',
    category: 'Permit',
    application_date: new Date('2024-01-15'),
    issued_date: new Date('2024-03-01'),
    completed_date: null,
    status: 'Issued',
    description:
      'Interior renovation including new plumbing and electrical work',
    est_const_cost: 150000,
    builder_name: 'ACME CONSTRUCTION INC',
    owner: 'JOHN DOE',
    dwelling_units_created: 0,
    dwelling_units_lost: 0,
    ward: '10',
    council_district: 'Toronto Centre',
    current_use: 'Residential',
    proposed_use: 'Residential',
    housing_units: 1,
    storeys: 2,
    latitude: 43.6532,
    longitude: -79.3832,
    geocoded_at: null,
    data_hash: 'abc123def456',
    first_seen_at: new Date('2024-03-01'),
    last_seen_at: new Date('2024-03-01'),
    neighbourhood_id: null,
    raw_json: null,
    location: null,
    photo_url: null,
    lifecycle_phase: null,
    lifecycle_stalled: false,
    lifecycle_classified_at: null,
    phase_started_at: null,
    // Spec 66 zoning feed — null until enrich-permits.js runs (override per test).
    zoning_class: null,
    bylaw_max_coverage_pct: null,
    bylaw_max_fsi: null,
    bylaw_max_height_m: null,
    exception_number: null,
    applicable_bylaws: null,
    overlay_summary: null,
    zoning_parcel_count: null,
    zoning_dominant_parcel_id: null,
    zoning_dominant_parcel_method: null,
    zoning_enriched_at: null,
    ...overrides,
  };
}

export function createMockLeadView(overrides: Partial<LeadView> = {}): LeadView {
  return {
    id: 1,
    user_id: '00000000-0000-0000-0000-000000000001',
    lead_key: 'permit:24 101234:01',
    lead_type: 'permit',
    permit_num: '24 101234',
    revision_num: '01',
    entity_id: null,
    trade_slug: 'plumbing',
    viewed_at: new Date('2024-03-01T12:00:00Z'),
    saved: false,
    ...overrides,
  };
}

// WF2 P6 (mig 212): CoA lead_view variant. Identity via lead_key='coa:...';
// permit_num/revision_num/entity_id are ALL NULL per the third XOR arm.
export function createMockCoaLeadView(overrides: Partial<LeadView> = {}): LeadView {
  return createMockLeadView({
    lead_key: 'coa:A0125-24',
    lead_type: 'coa',
    permit_num: null,
    revision_num: null,
    entity_id: null,
    ...overrides,
  });
}

export function createMockCostEstimate(
  overrides: Partial<CostEstimate> = {},
): CostEstimate {
  return {
    permit_num: '24 101234',
    revision_num: '01',
    estimated_cost: 150000,
    cost_source: 'permit',
    cost_tier: 'medium',
    cost_range_low: 120000,
    cost_range_high: 180000,
    premium_factor: 1.0,
    complexity_score: 50,
    model_version: 1,
    computed_at: new Date('2024-03-01T12:00:00Z'),
    is_geometric_override: false,
    modeled_gfa_sqm: null,
    trade_contract_values: {},
    ...overrides,
  };
}

export function createMockInspectionStageMapRow(
  overrides: Partial<InspectionStageMapRow> = {},
): InspectionStageMapRow {
  return {
    id: 1,
    stage_name: 'Structural Framing',
    stage_sequence: 30,
    trade_slug: 'plumbing',
    relationship: 'follows',
    min_lag_days: 5,
    max_lag_days: 14,
    precedence: 100,
    ...overrides,
  };
}

export function createMockUserProfile(overrides: Partial<UserProfile> = {}): UserProfile {
  return {
    user_id: '00000000-0000-0000-0000-000000000001',
    trade_slug: 'plumbing',
    display_name: null,
    created_at: new Date('2026-04-01T00:00:00Z'),
    updated_at: new Date('2026-04-01T00:00:00Z'),
    ...overrides,
  };
}

// Spec 116 N2 — per-product entitlement row (migration 228 shape). uuid
// user_id (entitlements is UUID-keyed / FK auth.users, unlike the pre-229
// user_profiles factory above, which keeps its legacy string uid until the
// 229 wave retires it repo-wide).
export interface EntitlementRow {
  user_id: string;
  product: 'lead_gen' | 'flight_center';
  status: 'trial' | 'active' | 'past_due' | 'expired' | 'cancelled_pending_deletion' | 'admin_managed';
  stripe_subscription_id: string | null;
  current_period_end: Date | null;
  trial_started_at: Date | null;
  last_stripe_event_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export function createMockEntitlement(overrides: Partial<EntitlementRow> = {}): EntitlementRow {
  return {
    user_id: '00000000-0000-0000-0000-000000000001',
    product: 'lead_gen',
    status: 'trial',
    stripe_subscription_id: null,
    current_period_end: null,
    trial_started_at: new Date('2026-04-01T00:00:00Z'),
    last_stripe_event_at: null,
    created_at: new Date('2026-04-01T00:00:00Z'),
    updated_at: new Date('2026-04-01T00:00:00Z'),
    ...overrides,
  };
}

export function createMockTrade(overrides: Partial<Trade> = {}): Trade {
  return {
    id: 1,
    slug: 'plumbing',
    name: 'Plumbing',
    icon: 'droplet',
    color: '#2196F3',
    sort_order: 8,
    ...overrides,
  };
}

export function createMockTradeMatch(
  overrides: Partial<TradeMatch> = {}
): TradeMatch {
  return {
    permit_num: '24 101234',
    revision_num: '01',
    trade_id: 1,
    trade_slug: 'plumbing',
    trade_name: 'Plumbing',
    tier: 1,
    confidence: 0.95,
    is_active: true,
    phase: 'structural',
    lead_score: 75,
    ...overrides,
  };
}

export function createMockTradeMappingRule(
  overrides: Partial<TradeMappingRule> = {}
): TradeMappingRule {
  return {
    id: 1,
    trade_id: 8,
    tier: 1,
    match_field: 'permit_type',
    match_pattern: 'Plumbing',
    confidence: 0.95,
    phase_start: 3,
    phase_end: 9,
    is_active: true,
    ...overrides,
  };
}

export function createMockEntity(overrides: Partial<Entity> = {}): Entity {
  return {
    id: 1,
    legal_name: 'ACME CONSTRUCTION INC',
    trade_name: null,
    name_normalized: 'ACME CONSTRUCTION',
    entity_type: null,
    primary_phone: '416-555-1234',
    primary_email: 'info@acmeconstruction.ca',
    website: 'https://acmeconstruction.ca',
    linkedin_url: null,
    google_place_id: null,
    google_rating: 4.2,
    google_review_count: 15,
    is_wsib_registered: false,
    permit_count: 12,
    first_seen_at: new Date('2023-01-01'),
    last_seen_at: new Date('2024-03-01'),
    last_enriched_at: null,
    photo_url: null,
    photo_validated_at: null,
    ...overrides,
  };
}

/** @deprecated Use createMockEntity instead */
export const createMockBuilder = createMockEntity;

export function createMockEntityProject(overrides: Partial<EntityProject> = {}): EntityProject {
  return {
    id: 1,
    entity_id: 1,
    permit_num: '24 101234',
    revision_num: '01',
    coa_file_num: null,
    role: 'Builder',
    observed_at: new Date('2024-03-01'),
    ...overrides,
  };
}

export function createMockSyncRun(overrides: Partial<SyncRun> = {}): SyncRun {
  return {
    id: 1,
    started_at: new Date(),
    completed_at: null,
    status: 'running',
    records_total: 0,
    records_new: 0,
    records_updated: 0,
    records_unchanged: 0,
    records_errors: 0,
    error_message: null,
    snapshot_path: null,
    duration_ms: null,
    ...overrides,
  };
}

export function createMockPermitChange(
  overrides: Partial<PermitChange> = {}
): PermitChange {
  return {
    permit_num: '24 101234',
    revision_num: '01',
    field_name: 'status',
    old_value: 'Application Filed',
    new_value: 'Issued',
    ...overrides,
  };
}

export function createMockParcel(overrides: Partial<Parcel> = {}): Parcel {
  return {
    id: 1,
    parcel_id: '5090819',
    feature_type: 'COMMON',
    address_number: '5000',
    linear_name_full: 'Jane St',
    addr_num_normalized: '5000',
    street_name_normalized: 'JANE',
    street_type_normalized: 'ST',
    stated_area_raw: '500.00 sq.m',
    lot_size_sqm: 500.0,
    lot_size_sqft: 5381.96,
    frontage_m: 15.0,
    frontage_ft: 49.21,
    depth_m: 33.33,
    depth_ft: 109.35,
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [-79.5, 43.75],
        [-79.4999, 43.75],
        [-79.4999, 43.7503],
        [-79.5, 43.7503],
        [-79.5, 43.75],
      ]],
    },
    is_irregular: false,
    date_effective: new Date('2020-01-01'),
    date_expiry: new Date('3000-01-01'),
    created_at: new Date('2024-01-01'),
    // Spec 65 zoning feed — null until enrich-parcels.js runs (override per test).
    zoning_class: null,
    zoning_zn_string: null,
    zoning_gen_zone: null,
    zoning_holding: null,
    zone_status: null,
    bylaw_max_fsi: null,
    bylaw_max_coverage_pct: null,
    bylaw_max_height_m: null,
    bylaw_max_stories: null,
    bylaw_max_units: null,
    bylaw_max_density: null,
    bylaw_min_frontage_m: null,
    bylaw_min_area_sqm: null,
    bylaw_standard_setback_m: null,
    bylaw_pct_commercial_max: null,
    bylaw_pct_residential_max: null,
    bylaw_pct_employment_max: null,
    bylaw_pct_office_max: null,
    exception_number: null,
    exception_text: null,
    bylaw_chapter: null,
    bylaw_section: null,
    bylaw_exception_ref: null,
    in_policy_area: null,
    on_policy_road: null,
    in_rooming_house_overlay: null,
    in_parking_zone_overlay: null,
    in_building_setback_overlay: null,
    in_sixplex_area: null,
    sixplex_area_type: null,
    sixplex_membership_basis: null,
    on_priority_retail: null,
    in_queenstw_eat_overlay: null,
    zoning_overlays: null,
    zoning_base_source_id: null,
    zoning_dominant_area_share: null,
    zoning_is_ambiguous: null,
    zoning_base_source_dataset_version: null,
    zoning_enriched_at: null,
    ...overrides,
  };
}

export function createMockNeighbourhood(overrides: Partial<Neighbourhood> = {}): Neighbourhood {
  return {
    id: 1,
    neighbourhood_id: 129,
    name: 'Agincourt North',
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [-79.28, 43.80],
        [-79.26, 43.80],
        [-79.26, 43.82],
        [-79.28, 43.82],
        [-79.28, 43.80],
      ]],
    },
    avg_household_income: 95000,
    median_household_income: 78000,
    avg_individual_income: 42000,
    low_income_pct: 14.5,
    tenure_owner_pct: 72.3,
    tenure_renter_pct: 27.7,
    period_of_construction: '1961-1980',
    couples_pct: 48.2,
    lone_parent_pct: 18.5,
    married_pct: 52.1,
    university_degree_pct: 35.8,
    immigrant_pct: 68.2,
    visible_minority_pct: 78.4,
    english_knowledge_pct: 88.1,
    top_mother_tongue: 'Mandarin',
    census_year: 2021,
    created_at: new Date('2024-01-01'),
    ...overrides,
  };
}

export function createMockDataQualitySnapshot(
  overrides: Partial<DataQualitySnapshot> = {}
): DataQualitySnapshot {
  return {
    id: 1,
    snapshot_date: '2024-03-01',
    total_permits: 237000,
    active_permits: 180000,
    permits_with_trades: 156600,
    trade_matches_total: 204000,
    trade_avg_confidence: 0.82,
    trade_tier1_count: 91800,
    trade_tier2_count: 77520,
    trade_tier3_count: 34680,
    trade_residential_classified: 120000,
    trade_residential_total: 140000,
    trade_commercial_classified: 28000,
    trade_commercial_total: 38000,
    permits_with_builder: 165000,
    builders_total: 12000,
    builders_enriched: 8400,
    builders_with_phone: 6000,
    builders_with_email: 4800,
    builders_with_website: 3600,
    builders_with_google: 7200,
    builders_with_wsib: 2400,
    permits_with_parcel: 144000,
    parcel_exact_matches: 126000,
    parcel_name_matches: 18000,
    parcel_spatial_matches: 0,
    parcel_avg_confidence: 0.91,
    permits_with_neighbourhood: 162000,
    permits_geocoded: 171000,
    coa_total: 5000,
    coa_linked: 3500,
    coa_avg_confidence: 0.72,
    coa_high_confidence: 2800,
    coa_low_confidence: 350,
    permits_with_scope: 178000,
    scope_project_type_breakdown: { residential: 140000, commercial: 30000, 'mixed-use': 8000 },
    permits_with_scope_tags: 145000,
    permits_with_detailed_tags: 120000,
    scope_tags_top: { 'basement-finish': 18000, 'deck': 12000, '2nd-floor': 9500, 'kitchen': 8200, 'bathroom': 7800 },
    permits_updated_24h: 1200,
    permits_updated_7d: 8400,
    permits_updated_30d: 35000,
    last_sync_at: '2024-03-01T06:30:00Z',
    last_sync_status: 'completed',
    building_footprints_total: 820000,
    parcels_with_buildings: 540000,
    // Null tracking
    null_description_count: 5400,
    null_builder_name_count: 15000,
    null_est_const_cost_count: 3200,
    null_street_num_count: 800,
    null_street_name_count: 200,
    null_geo_id_count: 18000,
    // Violations
    violation_cost_out_of_range: 12,
    violation_future_issued_date: 3,
    violation_missing_status: 0,
    violations_total: 15,
    // Schema & SLA
    schema_column_counts: { permits: 30, builders: 15, coa_applications: 18 },
    sla_permits_ingestion_hours: 6.5,
    // Inspections
    inspections_total: 89,
    inspections_permits_scraped: 14,
    inspections_outstanding_count: 66,
    inspections_passed_count: 20,
    inspections_not_passed_count: 3,
    // Lead feed observability (migration 080)
    cost_estimates_total: null,
    cost_estimates_from_permit: null,
    cost_estimates_from_model: null,
    cost_estimates_null_cost: null,
    timing_calibration_total: null,
    timing_calibration_avg_sample: null,
    timing_calibration_freshness_hours: null,
    created_at: '2024-03-01T06:35:00Z',
    ...overrides,
  };
}

export function createMockBuildingFootprint(
  overrides: Partial<BuildingFootprint> = {}
): BuildingFootprint {
  return {
    id: 1,
    source_id: 'BLD-001',
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [-79.5, 43.75],
        [-79.4999, 43.75],
        [-79.4999, 43.7501],
        [-79.5, 43.7501],
        [-79.5, 43.75],
      ]],
    },
    footprint_area_sqm: 120.5,
    footprint_area_sqft: 1297.0,
    max_height_m: 9.5,
    min_height_m: 0.0,
    elev_z: 175.0,
    estimated_stories: 3,
    centroid_lat: 43.75005,
    centroid_lng: -79.49995,
    created_at: new Date('2024-01-01'),
    ...overrides,
  };
}

export function createMockParcelBuilding(
  overrides: Partial<ParcelBuilding> = {}
): ParcelBuilding {
  return {
    id: 1,
    parcel_id: 1,
    building_id: 1,
    is_primary: true,
    structure_type: 'primary',
    match_type: 'centroid_in_parcel',
    confidence: 0.95,
    linked_at: new Date('2024-01-01'),
    ...overrides,
  };
}

export function createMockProductGroup(
  overrides: Partial<ProductGroup> = {}
): ProductGroup {
  return {
    id: 1,
    slug: 'kitchen-cabinets',
    name: 'Kitchen Cabinets',
    sort_order: 1,
    ...overrides,
  };
}

export function createMockProductMatch(
  overrides: Partial<ProductMatch> = {}
): ProductMatch {
  return {
    permit_num: '24 101234',
    revision_num: '01',
    product_id: 1,
    product_slug: 'kitchen-cabinets',
    product_name: 'Kitchen Cabinets',
    confidence: 0.75,
    ...overrides,
  };
}

export function createMockInspection(
  overrides: Partial<Inspection> = {}
): Inspection {
  return {
    permit_num: '24 101234',
    stage_name: 'Structural Framing',
    status: 'Passed',
    inspection_date: '2024-06-15',
    scraped_at: '2024-06-16T10:00:00.000Z',
    ...overrides,
  };
}

export interface WsibRegistryEntry {
  id: number;
  legal_name: string;
  trade_name: string | null;
  legal_name_normalized: string;
  trade_name_normalized: string | null;
  mailing_address: string | null;
  predominant_class: string;
  naics_code: string | null;
  naics_description: string | null;
  subclass: string | null;
  subclass_description: string | null;
  business_size: string | null;
  linked_entity_id: number | null;
  match_confidence: number | null;
  matched_at: Date | null;
  first_seen_at: Date;
  last_seen_at: Date;
}

export function createMockWsibRegistryEntry(
  overrides: Partial<WsibRegistryEntry> = {}
): WsibRegistryEntry {
  return {
    id: 1,
    legal_name: '1234567 Ontario Inc.',
    trade_name: 'Acme Construction',
    legal_name_normalized: '1234567 ONTARIO',
    trade_name_normalized: 'ACME CONSTRUCTION',
    mailing_address: '123 Main St, Toronto, ON, M5V 1A1',
    predominant_class: 'G1',
    naics_code: '236110',
    naics_description: 'Residential building construction',
    subclass: 'G1',
    subclass_description: 'Residential building construction',
    business_size: 'Small Business',
    linked_entity_id: null,
    match_confidence: null,
    matched_at: null,
    first_seen_at: new Date(),
    last_seen_at: new Date(),
    ...overrides,
  };
}

// ─── Control Panel factories (Spec 86) ─────────────────────────────────────────

import type {
  LogicVariableRow,
  TradeConfigRow,
  ScopeMatrixRow,
  PricingRateRow,
  PricingLineRow,
} from '@/lib/admin/control-panel';

export function makeLogicVariable(overrides: Partial<LogicVariableRow> = {}): LogicVariableRow {
  return {
    key: 'los_base_divisor',
    value: 10000,
    jsonValue: null,
    description: 'Base divisor for LOS score calculation',
    updatedAt: new Date().toISOString(),
    ...overrides,
  };
}

export function makeTradeConfig(overrides: Partial<TradeConfigRow> = {}): TradeConfigRow {
  return {
    tradeSlug: 'plumbing',
    bidPhaseCutoff: 'P3',
    workPhaseTarget: 'P12',
    imminentWindowDays: 14,
    allocationPct: 0.065,
    multiplierBid: 2.8,
    multiplierWork: 1.6,
    baseRateSqft: 195,
    structureComplexityFactor: 1.4,
    ...overrides,
  };
}

export function makeScopeMatrixCell(overrides: Partial<ScopeMatrixRow> = {}): ScopeMatrixRow {
  return {
    permitType: 'new building',
    structureType: 'sfd',
    gfaAllocationPercentage: 1.0,
    ...overrides,
  };
}

// Batch-2 row 2.5 (Spec 88 §2.3 / Spec 124 R-AU) — the two pricing sections.
export function makePricingRate(overrides: Partial<PricingRateRow> = {}): PricingRateRow {
  return {
    archetype: 'KIT',
    costPerSqm: 1250,
    costAdjustmentFactor: 1.05,
    escalationIndexBase: 1.1,
    source: 'RSMeans 2026',
    asOfDate: '2026-01-01',
    ...overrides,
  };
}

export function makePricingLine(overrides: Partial<PricingLineRow> = {}): PricingLineRow {
  return {
    id: 'kitchen',
    archetype: 'KIT',
    baseConfidence: 'high',
    fitPermittedValues: null,
    ...overrides,
  };
}

// Spec 129 §D4 — one `coa_notice_variances` row (migration 252), snake_case as the DB holds it.
// Every value is synthetic; the row satisfies every CHECK (a `pair` with both values, a mapped target).
export interface CoaNoticeVarianceRow {
  variance_key: string;
  source_family: string;
  application_number: string;
  item_ordinal: number;
  hearing_date: string;
  decision_mailed_on: string | null;
  decision: string;
  decision_source: string;
  cited_bylaw: string | null;
  citation_kind: string;
  regulation_id_as_cited: string | null;
  exception_ref: string | null;
  zoning_as_stated: string | null;
  target: string;
  target_status: string;
  bound: string | null;
  required_value: number | null;
  required_unit: string | null;
  proposed_value: number | null;
  proposed_unit: string | null;
  parse_status: string;
  parse_confidence: string;
  qualified: boolean;
  source_sha256: string;
  source_page: number | null;
  extractor_version: string;
  vocab_version: string;
  // migration 284 (Spec 129 §2b): both NOT NULL with no default, so every insert must state them.
  doc_type: string;
  source_batch: string;
}

export function makeCoaNoticeVariance(overrides: Partial<CoaNoticeVarianceRow> = {}): CoaNoticeVarianceRow {
  const base: CoaNoticeVarianceRow = {
    variance_key: '',
    source_family: 'toronto_ca_decision_pdf',
    application_number: 'A0999/17EYK',
    item_ordinal: 1,
    hearing_date: '2017-07-13',
    decision_mailed_on: '2017-07-19',
    decision: 'approved_with_conditions',
    decision_source: 'committee',
    cited_bylaw: '569-2013',
    citation_kind: 'chapter_regulation',
    regulation_id_as_cited: '10.20.40.70(3)',
    exception_ref: null,
    zoning_as_stated: 'RD',
    target: 'side_setback_m',
    target_status: 'mapped',
    bound: 'min',
    required_value: 1.2,
    required_unit: 'm',
    proposed_value: 0.9,
    proposed_unit: 'm',
    parse_status: 'pair',
    parse_confidence: 'high',
    qualified: false,
    source_sha256: 'a'.repeat(64),
    source_page: 1,
    extractor_version: 'coa-extractor-1',
    vocab_version: 'coa-vocab-1',
    doc_type: 'decision_notice',
    source_batch: 'coa-2017-decisions',
    ...overrides,
  };
  if (!overrides.variance_key) {
    base.variance_key = `${base.source_family}|${base.application_number}|${base.item_ordinal}`;
  }
  return base;
}

// ─── task-506 (MF-110): the planted rows of the stored neighbours read (read-stored.ts NEIGHBOURS_SQL) ───

/** The coa_applications columns the neighbours read selects or filters on (migrations 009, 133, 166); a decided detached-house row by default. */
export interface CoaNeighbourApplicationRow {
  application_number: string;
  address: string | null;
  description: string | null;
  decision: string | null;
  decision_date: string | null;
  hearing_date: string | null;
  structure_type: string | null;
  scope_tags: string[] | null;
  project_type: string | null;
  coa_type_class: string | null;
  zoning_dominant_parcel_id: number | null;
  latitude: number | null;
  longitude: number | null;
  linked_permit_num: string | null;
}

export function makeCoaNeighbourApplication(overrides: Partial<CoaNeighbourApplicationRow> = {}): CoaNeighbourApplicationRow {
  return {
    application_number: 'A0506/24TEY',
    address: '12 Test Ave',
    description: 'To construct a new two-storey detached house.',
    decision: 'Approved on Condition',
    decision_date: '2024-05-01',
    hearing_date: '2024-04-10',
    structure_type: 'SFD - Detached',
    scope_tags: ['new-build'],
    project_type: 'new_build',
    coa_type_class: 'residential',
    zoning_dominant_parcel_id: null,
    latitude: 43.7,
    longitude: -79.4,
    linked_permit_num: null,
    ...overrides,
  };
}

/** The permits columns the neighbours read takes through linked_permit_num (permit_num, revision_num NOT NULL; residential_sqm, work). */
export interface CoaNeighbourPermitRow { permit_num: string; revision_num: string; residential_sqm: number | null; work: string | null }

export function makeCoaNeighbourPermit(overrides: Partial<CoaNeighbourPermitRow> = {}): CoaNeighbourPermitRow {
  return { permit_num: '24 100506 BLD', revision_num: '00', residential_sqm: 210, work: 'New Building', ...overrides };
}

// ─── Stored report reads (task-456 D4, Std §5.1: typed test data through factories) ───

import type { StoredRow, LotStamp } from '@/lib/report-projection/project';

/** One stored parcel_maxbld_scenarios row; the defaults are a current-looking `permitted` row (shas are placeholders: a test that needs the seed shas passes them). */
export function makeStoredScenarioRow(o: Partial<StoredRow> = {}): StoredRow {
  return {
    building_type: 'detached_house',
    field_id: 'permitted',
    increment: '1',
    status: 'permitted',
    value: null,
    unit: null,
    reason: null,
    flags: [],
    content_sha: 'c',
    catalogue_sha: 'cat',
    switchboard_sha: 'sw',
    settings_sha: 's',
    layer2_table_version: 'T1',
    switches: [],
    ...o,
  };
}

/** The lot's Layer 2 stamp row (bylaw_resolution_lot_stamps); ungated by default. */
export function makeLotStamp(o: Partial<LotStamp> = {}): LotStamp {
  return { lot_gate: null, table_version: 'T1', evaluator_version: 'E1', ...o };
}

/**
 * The parcels row the stored read selects (the select list of PARCEL_SQL, src/lib/report-projection/read-stored.ts).
 * No shared type exists for it, so the test builder declares one.
 */
export interface StoredParcelRow {
  id: number;
  parcel_id: string;
  zoning_zn_string: string | null;
  address: string | null;
  lot_size_sqm: string | number | null;
  is_corner_lot: boolean | null;
  is_heritage_designated: boolean | null;
  is_in_ravine_protection_area: boolean | null;
  // task-489 (MF-106): the About this lot rows the parcels read returns (the CASE aliases carry the bound name; no lineage column)
  is_through_lot: boolean | null;
  abuts_laneway: boolean | null; // task-574 (MF-161): the lane flag through the centreline stamp (read-stored.ts PARCEL_SQL)
  is_irregular: boolean | null;
  in_sixplex_area: boolean | null;
  zoning_holding: string | null;
  exception_number: string | null;
  zoning_is_ambiguous: boolean | null;
  on_policy_road: boolean | null;
}

/** A stored parcels row; extra planted columns (a leak test) are allowed through the Record part. */
export function makeStoredParcelRow(
  o: Partial<StoredParcelRow> & Record<string, unknown> = {},
): StoredParcelRow & Record<string, unknown> {
  return {
    id: 7,
    parcel_id: 'P-123',
    zoning_zn_string: 'R',
    address: '1 Test St',
    lot_size_sqm: '395.6',
    is_corner_lot: false,
    is_heritage_designated: null,
    is_in_ravine_protection_area: null,
    is_through_lot: null,
    abuts_laneway: null,
    is_irregular: null,
    in_sixplex_area: null,
    zoning_holding: null,
    exception_number: null,
    zoning_is_ambiguous: null,
    on_policy_road: null,
    ...o,
  };
}

/** A witness column catalog (table → columns) for the src SQL ledger tests. */
export function makeSqlCatalog(o: Record<string, string[]> = {}): Record<string, string[]> {
  return { permits: ['id', 'status', 'name'], entities: ['id', 'name'], ...o };
}

// ─── ST.P1 record rows (task-265, Std §5.1: typed test data through factories) ───

import type { RecordEntry, RecordRow } from '@/lib/report-projection/read-stored';

/** One stored field of a record option; the default is the `permitted` entry of a permitted option. */
export function makeRecordEntry(o: Partial<RecordEntry> = {}): RecordEntry {
  return { id: 'permitted', increment: 1, status: 'permitted', value: null, unit: null, reason: null, flags: [], switches: [], ...o };
}

/**
 * One parcel_report_records row as the record read returns it (ST.P1). The stamp defaults are placeholders: a test that needs a CURRENT record passes the
 * current shas (seed shas, settings sha, building-types sha, the record shape sha) and the lot stamp's versions.
 */
export function makeReportRecordRow(o: Partial<RecordRow> = {}): RecordRow {
  return {
    option_key: 'detached_house',
    layer2_table_version: 'T1',
    layer2_evaluator_version: 'E1',
    settings_sha: 's',
    catalogue_sha: 'cat',
    switchboard_sha: 'sw',
    building_types_sha: 'bt',
    shape_sha: 'shape',
    input_stamp: null,
    fields: [makeRecordEntry()],
    content_sha: 'c',
    ...o,
  };
}

// ─── task-506 (MF-110 stage 2): the scripted neighbours read for the fake pools (read-stored.ts readCoaNeighbours) ───

import type { NeighbourRow, NeighbourSettingRow } from '@/lib/report-projection/neighbours';

/** One NEIGHBOURS_SQL row as the read hands it over: a decided detached-house application 100 m away by default. */
export function makeNeighbourRow(o: Partial<NeighbourRow> = {}): NeighbourRow {
  return {
    application_number: 'A0506/24TEY', address: '12 Test Ave', description: 'To construct a new two-storey detached house.', decision: 'Approved on Condition',
    decision_date: '2024-05-01', hearing_date: '2024-04-10', structure_type: 'SFD - Detached', scope_tags: ['new-build'], project_type: 'new_build',
    coa_type_class: 'residential', zoning_dominant_parcel_id: null, distance_m: 100, variances: [], permits: [],
    ...o,
  };
}

/** The seven neighbour settings at the migration 338 starting values (reaches 400, 400, 750, 1000, 400 m; all years; 10 cards). */
export function makeNeighbourSettingRows(over: Record<string, number | string | null> = {}): NeighbourSettingRow[] {
  const base: Record<string, number | string | null> = {
    nearby_coa_reach_m_detached: 400, nearby_coa_reach_m_secondary_suite: 400, nearby_coa_reach_m_rear_suite: 750, nearby_coa_reach_m_houseplex: 1000,
    nearby_coa_reach_m_renovation_expand: 400, nearby_coa_since_date: 0, nearby_coa_cards_max: 10, ...over,
  };
  return Object.entries(base).map(([variable_key, variable_value]) => ({ variable_key, variable_value }));
}

/** What a fake pool's neighbours read sees: the settings rows, the lot centroid (null: none), the DB date and the coa rows in the box. */
export interface NeighboursWorld { settings: NeighbourSettingRow[]; centroid: { lat: number; lng: number } | null; today: string; rows: NeighbourRow[] }
/** No settings stored (migration 338 not yet run on dev): every family option reads Not yet available. */
export const NO_NEIGHBOUR_SETTINGS: NeighboursWorld = { settings: [], centroid: { lat: 43.7, lng: -79.4 }, today: '2026-12-04', rows: [] };

/**
 * The scripted answer of one neighbours-read statement on a fake pool (its own client: BEGIN, COMMIT, ROLLBACK; the time limit setting and set_config;
 * REACH_SQL; NEIGHBOURS_SQL), or undefined for any other statement, so each fake keeps its own matchers and its throw on an unexpected query.
 */
export function neighboursPoolAnswer(text: string, params: unknown, w: NeighboursWorld = NO_NEIGHBOUR_SETTINGS): { rows: unknown[]; rowCount?: number } | undefined {
  if (/^(BEGIN|COMMIT|ROLLBACK)$/.test(text)) return { rows: [] };
  if (/FROM logic_variables WHERE variable_key = \$1/.test(text) && Array.isArray(params) && params[0] === 'parcel_tool_meter_statement_timeout_ms') return { rows: [{ variable_value: '5000' }] };
  if (/set_config\('lock_timeout'/.test(text)) return { rows: [{}] };
  if (/AS centroid_lat/.test(text)) return { rows: [{ today: w.today, centroid_lat: w.centroid?.lat ?? null, centroid_lng: w.centroid?.lng ?? null, settings: w.settings }] };
  if (/JOIN coa_applications/.test(text)) return { rows: w.rows };
  return undefined;
}

// ---- task-97 (MB-42, PLAN-97-v4 section 4): the owner entry row (migration 342) and the record inputs (read-stored.ts RecordInputs) ----
import type { OwnerInput, RecordInputs } from '@/lib/report-projection/read-stored';

/** One parcel_owner_inputs row as the table holds it (migration 342): one key, a number or a word, source 'user', active unless overridden. */
export interface OwnerEntryRow {
  parcel_id: number;
  input_key: 'footprint_m2' | 'storeys' | 'basement' | 'empty_lot' | 'lawfully_existing_status' | string;
  value_num: number | null;
  value_word: string | null;
  source: string;
  status: 'active' | 'reverted';
  entered_at: string;
  reverted_at: string | null;
}
/** A footprint entry of 72.68 m2 on lot 7 (the A0175 key footprint), active. */
export function makeOwnerEntryRow(o: Partial<OwnerEntryRow> = {}): OwnerEntryRow {
  return { parcel_id: 7, input_key: 'footprint_m2', value_num: 72.68, value_word: null, source: 'user', status: 'active', entered_at: '2026-12-09T10:00:00.000Z', reverted_at: null, ...o };
}

/** The record inputs of a lot with no entry (the DB clock only): every stamp, area and owner field null. */
export function makeRecordInputs(o: Partial<RecordInputs> = {}): RecordInputs {
  return { read_at: '2026-11-29T12:00:00.000Z', input_stamp: null, lot_area_sqm: null, owner_input: null, ...o };
}

/** A whole house entry, typed (the A0175 key: footprint 72.68, two storeys, an unfinished basement, not empty, the status unanswered). */
export function makeOwnerInput(o: Partial<OwnerInput> = {}): OwnerInput {
  return { footprint_m2: 72.68, storeys: 2, basement: 'unfinished', empty_lot: false, ...o };
}

// ---- task-561 (MF-149, PLAN-561-v3 section 5.3; GROUNDER-PLAN-3 D9 item 16): the mock manifest, its key extract and one page part, typed so a
// planted RS-14 input is built through one named factory call (scripts/surfaces/_schema/report-mock-manifest.json, field-table-v34.keys.json) ----

/** One manifest row: exactly the six closed fields (GROUNDER-PLAN-3 D7 item 4). */
export interface ManifestRow {
  element: string;
  key: string;
  kind: 'content' | 'field' | 'position' | string;
  status: 'table' | 'legacy' | 'mock_only' | string;
  source: string;
  owner: string | null;
}
/** The manifest's top level (PLAN-561-v3 section 5.1). */
export interface Manifest {
  $comment: string;
  version: number;
  mock: { version: string; file: string; sha256: string };
  field_table: { name: string; sha256: string; extract: string; extract_sha256: string };
  table_groups: Record<string, { elements: string[]; basis: string; split?: string }>;
  legacy_max: number;
  rows: ManifestRow[];
}
/** One printed (group, kind, key) of the signed table with the first option row that shows it. */
export interface KeyExtractEntry { group: string; kind: 'content' | 'field' | string; key: string; row: string }
/** The key extract: keys, row ids, group tags and sha pins only. */
export interface KeyExtract {
  $comment: string;
  version: number;
  table: { name: string; sha256: string; bytes: number };
  mock: { version: string };
  entries: KeyExtractEntry[];
  hidden_totals: Record<string, number>;
  hidden_total_sum: number;
  ad_ruled_rows: string[];
  mock_only: { key: string; list_group: string; tags: string[] }[];
}
/** One page-table part, as report-page.json sections[].parts[] holds it (the members RS-14 reads). */
export interface PagePart { role: string; brief?: string; content?: string; field?: string; why?: string }

/** A legacy size row for the planted key zz.planted, owned by the option card. */
export function createMockManifestRow(o: Partial<ManifestRow> = {}): ManifestRow {
  return { element: 'size', key: 'zz.planted', kind: 'content', status: 'legacy', source: 'page-text:zz.planted', owner: 'task-566', ...o };
}
/** A manifest with no rows and planted pins (64 zeros); a test fills rows and pins it needs. */
export function createMockManifest(o: Partial<Manifest> = {}): Manifest {
  return {
    $comment: 'planted',
    version: 1,
    mock: { version: 'v0', file: 'planted.html', sha256: '0'.repeat(64) },
    field_table: { name: 'planted.md', sha256: '0'.repeat(64), extract: 'scripts/surfaces/_schema/planted.keys.json', extract_sha256: '0'.repeat(64) },
    table_groups: { size: { elements: ['size'], basis: 'standard_comment' } },
    legacy_max: 0,
    rows: [],
    ...o,
  };
}
/** A key extract with no entries, recording the planted table sha (64 zeros). */
export function createMockKeyExtract(o: Partial<KeyExtract> = {}): KeyExtract {
  return {
    $comment: 'planted',
    version: 1,
    table: { name: 'planted.md', sha256: '0'.repeat(64), bytes: 0 },
    mock: { version: 'v0' },
    entries: [],
    hidden_totals: {},
    hidden_total_sum: 0,
    ad_ruled_rows: [],
    mock_only: [],
    ...o,
  };
}
/** A size label part with no binding; a test adds content or field. */
export function createMockPagePart(o: Partial<PagePart> = {}): PagePart {
  return { role: 'size.label', brief: 'ZZ', ...o };
}
