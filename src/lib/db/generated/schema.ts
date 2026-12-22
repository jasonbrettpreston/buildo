import { pgTable, pgSchema, customType, integer, boolean, text, numeric, index, unique, check, smallint, char, geometry, bigint, varchar, timestamp, foreignKey, uuid, uniqueIndex, serial, date, bigserial, pgPolicy, jsonb, doublePrecision, primaryKey, pgView, pgMaterializedView, pgEnum } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

// MANUAL PATCH (re-apply after every `npm run db:generate`): migration 295 (Q-STOR a) stores bylaw_resolution_lots.row_sha,
// table_version and evaluator_version as bytea; drizzle-kit has no pg bytea type (it emits a TODO and unknown(), which pg-core does not
// export), so those three columns use the `bytea` customType defined above bylawResolutionLots (customType is imported for it).
// MANUAL PATCH (re-apply after every `npm run db:generate`): drizzle-kit
// introspect scopes to the public schema, so the migration-229 FKs to
// auth.users(id) are emitted as `users.id` references with no `users`
// definition, while relations.ts imports `usersInAuth` from this file.
// This minimal auth.users stub satisfies both; only `id` is modeled because
// only `id` is referenced.
const authSchema = pgSchema("auth");
export const usersInAuth = authSchema.table("users", {
	id: uuid().primaryKey().notNull(),
});
const users = usersInAuth;

export const entityTypeEnum = pgEnum("entity_type_enum", ['Corporation', 'Individual'])
export const permitTypeClass = pgEnum("permit_type_class", ['construction', 'signage', 'administrative', 'safety_upgrade', 'unclassified'])
export const projectRoleEnum = pgEnum("project_role_enum", ['Builder', 'Architect', 'Applicant', 'Owner', 'Agent', 'Engineer'])


export const entitiesCohortBak20261018T0300Z = pgTable("entities_cohort_bak_20261018t0300z", {
	id: integer().primaryKey().notNull(),
	isWsibRegistered: boolean("is_wsib_registered"),
});

export const coaNoticeVariancesCohortBak20261010T2245Z = pgTable("coa_notice_variances_cohort_bak_20261010t2245z", {
	varianceKey: text("variance_key").primaryKey().notNull(),
	requiredValue: numeric("required_value"),
});

export const bylawMapAreas = pgTable("bylaw_map_areas", {
	areaKey: text("area_key").primaryKey().notNull(),
	mapCode: text("map_code").notNull(),
	source: text().notNull(),
	sourceFeatureId: integer("source_feature_id").notNull(),
	areaType: smallint("area_type").notNull(),
	areaName: text("area_name").notNull(),
	seedSha256: char("seed_sha256", { length: 64 }).notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
}, (table) => [
	index("idx_bylaw_map_areas_geom_gist").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("bylaw_map_areas_source_feature_uniq").on(table.source, table.sourceFeatureId),
	check("bylaw_map_areas_area_type_check", sql`area_type = ANY (ARRAY[3, 4])`),
	check("bylaw_map_areas_key_shape", sql`area_key = ((source || ':'::text) || (source_feature_id)::text)`),
	check("bylaw_map_areas_map_code_check", sql`map_code = '600.60'::text`),
	check("bylaw_map_areas_seed_sha256_check", sql`seed_sha256 ~ '^[0-9a-f]{64}$'::text`),
	check("bylaw_map_areas_source_check", sql`source = ANY (ARRAY['city_gis_layer80'::text, 'ckan_wards_2018'::text])`),
]);

export const ravinesCohortBak20261018T0227Z = pgTable("ravines_cohort_bak_20261018t0227z", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	sourceId: bigint("source_id", { mode: "number" }).primaryKey().notNull(),
	sourceDatasetVersion: text("source_dataset_version"),
});

export const addressPointsCohortBak20261021T1314Z = pgTable("address_points_cohort_bak_20261021t1314z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const permitsCohortBak20261021T1315Z = pgTable("permits_cohort_bak_20261021t1315z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const entitiesCohortBak20261022T2046Z = pgTable("entities_cohort_bak_20261022t2046z", {
	id: integer().primaryKey().notNull(),
	isWsibRegistered: boolean("is_wsib_registered"),
});

export const wsibRegistryCohortBak20261018T0229Z = pgTable("wsib_registry_cohort_bak_20261018t0229z", {
	id: integer().primaryKey().notNull(),
	matchConfidence: numeric("match_confidence", { precision: 3, scale:  2 }),
});

export const entitiesCohortBak20261018T0230Z = pgTable("entities_cohort_bak_20261018t0230z", {
	id: integer().primaryKey().notNull(),
	isWsibRegistered: boolean("is_wsib_registered"),
});

export const parcelsCohortBak20261021T1316Z = pgTable("parcels_cohort_bak_20261021t1316z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const ravinesCohortBak20261021T1317Z = pgTable("ravines_cohort_bak_20261021t1317z", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	sourceId: bigint("source_id", { mode: "number" }).primaryKey().notNull(),
	sourceDatasetVersion: text("source_dataset_version"),
});

export const parcelsCohortBak20261018T0231Z = pgTable("parcels_cohort_bak_20261018t0231z", {
	id: integer().primaryKey().notNull(),
	centroidLat: numeric("centroid_lat", { precision: 10, scale:  7 }),
});

export const permitParcelsCohortBak20261018T0232Z = pgTable("permit_parcels_cohort_bak_20261018t0232z", {
	id: integer().primaryKey().notNull(),
	confidence: numeric({ precision: 3, scale:  2 }),
});

export const permitsCohortBak20261022T2051Z = pgTable("permits_cohort_bak_20261022t2051z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	neighbourhoodId: integer("neighbourhood_id"),
});

export const permitsCohortBak20261022T2052Z = pgTable("permits_cohort_bak_20261022t2052z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const parcelsCohortBak20261022T2054Z = pgTable("parcels_cohort_bak_20261022t2054z", {
	id: integer().primaryKey().notNull(),
	heritageDatasetVersionWhenEnriched: text("heritage_dataset_version_when_enriched"),
});

export const parcelsCohortBak20261022T2055Z = pgTable("parcels_cohort_bak_20261022t2055z", {
	id: integer().primaryKey().notNull(),
	costFbTotal: numeric("cost_fb_total", { precision: 12, scale:  2 }),
});

export const parcelsCohortBak20261022T2053Z = pgTable("parcels_cohort_bak_20261022t2053z", {
	id: integer().primaryKey().notNull(),
	ravineDatasetVersionWhenEnriched: text("ravine_dataset_version_when_enriched"),
});

export const addressPointsCohortBak20261022T2056Z = pgTable("address_points_cohort_bak_20261022t2056z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const parcelsCohortBak20261022T2057Z = pgTable("parcels_cohort_bak_20261022t2057z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const parcelsCohortBak20261018T0233Z = pgTable("parcels_cohort_bak_20261018t0233z", {
	id: integer().primaryKey().notNull(),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
});

export const backupCoaLinkStreetType20261010213438 = pgTable("_backup_coa_link_street_type_20261010_213438", {
	leadId: text("lead_id"),
	parcelId: integer("parcel_id"),
	matchType: varchar("match_type", { length: 20 }),
	confidence: numeric({ precision: 3, scale:  2 }),
	matchedAt: timestamp("matched_at", { withTimezone: true, mode: 'string' }),
	coaId: integer("coa_id"),
	priorParcelLinkedAt: timestamp("prior_parcel_linked_at", { withTimezone: true, mode: 'string' }),
});

export const addressPointsCohortBak20261003T0138Z = pgTable("address_points_cohort_bak_20261003t0138z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const addressPointsCohortBak20261002T2313Z = pgTable("address_points_cohort_bak_20261002t2313z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const addressPointsCohortBak20261005T2025Z = pgTable("address_points_cohort_bak_20261005t2025z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const costEstimatesCohortBak20261022T2345Z = pgTable("cost_estimates_cohort_bak_20261022t2345z", {
	leadId: text("lead_id").primaryKey().notNull(),
	estimatedCost: numeric("estimated_cost", { precision: 15, scale:  2 }),
});

export const addressPointsRetiredBak20261003 = pgTable("address_points_retired_bak_20261003", {
	addressPointId: integer("address_point_id"),
	latitude: numeric({ precision: 10, scale:  7 }),
	longitude: numeric({ precision: 10, scale:  7 }),
	addressNumber: text("address_number"),
	linearNameFull: text("linear_name_full"),
	addressFull: text("address_full"),
	loNum: integer("lo_num"),
	hiNum: integer("hi_num"),
	maintStage: text("maint_stage"),
	addressStatus: text("address_status"),
	addressClassDesc: text("address_class_desc"),
	classFamilyDesc: text("class_family_desc"),
	placeName: text("place_name"),
	addrNumNormalized: text("addr_num_normalized"),
	linearNameNormalized: text("linear_name_normalized"),
	geom: geometry({ type: "point", srid: 4326 }),
});

export const parcelsCohortBak20261021T1319Z = pgTable("parcels_cohort_bak_20261021t1319z", {
	id: integer().primaryKey().notNull(),
	centroidLat: numeric("centroid_lat", { precision: 10, scale:  7 }),
});

export const adminBackupCodes = pgTable("admin_backup_codes", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity({ name: "admin_backup_codes_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 9223372036854775807, cache: 1 }),
	userId: uuid("user_id").notNull(),
	codeHash: text("code_hash").notNull(),
	codeSalt: text("code_salt").notNull(),
	usedAt: timestamp("used_at", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_admin_backup_codes_user_unused").using("btree", table.userId.asc().nullsLast().op("uuid_ops")).where(sql`(used_at IS NULL)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "admin_backup_codes_user_id_fkey"
		}).onDelete("cascade"),
]);

export const permitParcelsCohortBak20261021T1320Z = pgTable("permit_parcels_cohort_bak_20261021t1320z", {
	id: integer().primaryKey().notNull(),
	confidence: numeric({ precision: 3, scale:  2 }),
});

export const parcelsCohortBak20261021T1321Z = pgTable("parcels_cohort_bak_20261021t1321z", {
	id: integer().primaryKey().notNull(),
	ravineDatasetVersionWhenEnriched: text("ravine_dataset_version_when_enriched"),
});

export const parcelsCohortBak20261021T1322Z = pgTable("parcels_cohort_bak_20261021t1322z", {
	id: integer().primaryKey().notNull(),
	heritageDatasetVersionWhenEnriched: text("heritage_dataset_version_when_enriched"),
});

export const permitsCohortBak20261021T1325Z = pgTable("permits_cohort_bak_20261021t1325z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	neighbourhoodId: integer("neighbourhood_id"),
});

export const parcelsCohortBak20261021T1323Z = pgTable("parcels_cohort_bak_20261021t1323z", {
	id: integer().primaryKey().notNull(),
	isCornerLot: boolean("is_corner_lot"),
});

export const wsibRegistryCohortBak20261021T1326Z = pgTable("wsib_registry_cohort_bak_20261021t1326z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const parcelsCohortBak20261021T1330Z = pgTable("parcels_cohort_bak_20261021t1330z", {
	id: integer().primaryKey().notNull(),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
});

export const wsibRegistryCohortBak20261021T1327Z = pgTable("wsib_registry_cohort_bak_20261021t1327z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const engineHealthSnapshots = pgTable("engine_health_snapshots", {
	id: serial().primaryKey().notNull(),
	tableName: text("table_name").notNull(),
	snapshotDate: date("snapshot_date").default(sql`CURRENT_DATE`).notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	nLiveTup: bigint("n_live_tup", { mode: "number" }).default(0).notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	nDeadTup: bigint("n_dead_tup", { mode: "number" }).default(0).notNull(),
	deadRatio: numeric("dead_ratio", { precision: 6, scale:  4 }).default('0').notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	seqScan: bigint("seq_scan", { mode: "number" }).default(0).notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	idxScan: bigint("idx_scan", { mode: "number" }).default(0).notNull(),
	seqRatio: numeric("seq_ratio", { precision: 6, scale:  4 }).default('0').notNull(),
	capturedAt: timestamp("captured_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	uniqueIndex("uq_engine_health_table_date").using("btree", table.tableName.asc().nullsLast().op("date_ops"), table.snapshotDate.asc().nullsLast().op("date_ops")),
]);

export const entities = pgTable("entities", {
	id: serial().primaryKey().notNull(),
	legalName: varchar("legal_name", { length: 500 }).notNull(),
	tradeName: varchar("trade_name", { length: 500 }),
	nameNormalized: varchar("name_normalized", { length: 750 }).notNull(),
	entityType: entityTypeEnum("entity_type"),
	primaryPhone: varchar("primary_phone", { length: 50 }),
	primaryEmail: varchar("primary_email", { length: 200 }),
	website: varchar({ length: 500 }),
	linkedinUrl: varchar("linkedin_url", { length: 500 }),
	googlePlaceId: varchar("google_place_id", { length: 200 }),
	googleRating: numeric("google_rating", { precision: 2, scale:  1 }),
	googleReviewCount: integer("google_review_count"),
	isWsibRegistered: boolean("is_wsib_registered").default(false),
	permitCount: integer("permit_count").default(0).notNull(),
	firstSeenAt: timestamp("first_seen_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	lastSeenAt: timestamp("last_seen_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	lastEnrichedAt: timestamp("last_enriched_at", { withTimezone: true, mode: 'string' }),
	photoUrl: varchar("photo_url", { length: 500 }),
	photoValidatedAt: timestamp("photo_validated_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	index("idx_entities_name_norm").using("btree", table.nameNormalized.asc().nullsLast().op("text_ops")),
	index("idx_entities_name_trgm").using("gin", table.nameNormalized.asc().nullsLast().op("gin_trgm_ops")),
	index("idx_entities_permit_count").using("btree", table.permitCount.desc().nullsFirst().op("int4_ops")),
	unique("entities_name_normalized_key").on(table.nameNormalized),
	check("entities_photo_url_https", sql`(photo_url IS NULL) OR ((photo_url)::text ~ '^https://[a-zA-Z0-9][a-zA-Z0-9.\-]*(/.*)?$'::text)`),
]);

export const wsibRegistryCohortBak20261016T1905Z = pgTable("wsib_registry_cohort_bak_20261016t1905z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const parcelsCohortBak20261016T1813Z = pgTable("parcels_cohort_bak_20261016t1813z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const wsibRegistryCohortBak20261016T1816Z = pgTable("wsib_registry_cohort_bak_20261016t1816z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const addressPointsCohortBak20261016T1912Z = pgTable("address_points_cohort_bak_20261016t1912z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const addressPointsCohortBak20261016T1938Z = pgTable("address_points_cohort_bak_20261016t1938z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const wsibRegistryCohortBak20261021T1328Z = pgTable("wsib_registry_cohort_bak_20261021t1328z", {
	id: integer().primaryKey().notNull(),
	matchConfidence: numeric("match_confidence", { precision: 3, scale:  2 }),
});

export const wsibRegistryCohortBak20261016T1817Z = pgTable("wsib_registry_cohort_bak_20261016t1817z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const heritageProperties = pgTable("heritage_properties", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	sourceId: bigint("source_id", { mode: "number" }).notNull(),
	status: text().notNull(),
	geom: geometry({ type: "point", srid: 4326 }).notNull(),
	designatedDate: date("designated_date"),
	bylawNo: text("bylaw_no"),
	htgConserName: text("htg_conser_name"),
	buildingType: text("building_type"),
	reason: text(),
	addressText: text("address_text").notNull(),
	constructionYear: integer("construction_year"),
	sourceDatasetVersion: text("source_dataset_version").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_heritage_properties_geog_gist").using("gist", sql`((geom)::geography)`),
	index("idx_heritage_properties_geom_gist").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	index("idx_heritage_properties_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
	unique("heritage_properties_source_id_key").on(table.sourceId),
	check("heritage_properties_status_check", sql`status = ANY (ARRAY['part_iv'::text, 'part_v_member'::text])`),
]);

export const wsibRegistryCohortBak20261016T1906Z = pgTable("wsib_registry_cohort_bak_20261016t1906z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const inspectionStageMap = pgTable("inspection_stage_map", {
	id: serial().primaryKey().notNull(),
	stageName: text("stage_name").notNull(),
	stageSequence: integer("stage_sequence").notNull(),
	tradeSlug: varchar("trade_slug", { length: 50 }).notNull(),
	relationship: varchar({ length: 20 }).notNull(),
	minLagDays: integer("min_lag_days").notNull(),
	maxLagDays: integer("max_lag_days").notNull(),
	precedence: integer().default(100).notNull(),
}, (table) => [
	uniqueIndex("idx_inspection_stage_map_stage_trade_prec").using("btree", table.stageName.asc().nullsLast().op("int4_ops"), table.tradeSlug.asc().nullsLast().op("int4_ops"), table.precedence.asc().nullsLast().op("text_ops")),
	index("idx_inspection_stage_map_trade").using("btree", table.tradeSlug.asc().nullsLast().op("text_ops")),
	check("inspection_stage_map_check", sql`(min_lag_days >= 0) AND (max_lag_days >= min_lag_days)`),
	check("inspection_stage_map_precedence_check", sql`precedence > 0`),
	check("inspection_stage_map_relationship_check", sql`(relationship)::text = ANY (ARRAY[('follows'::character varying)::text, ('concurrent'::character varying)::text])`),
	check("inspection_stage_map_stage_sequence_check", sql`stage_sequence = ANY (ARRAY[10, 20, 30, 40, 50, 60, 70])`),
]);

export const permitsCohortBak20261018T0234Z = pgTable("permits_cohort_bak_20261018t0234z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	neighbourhoodId: integer("neighbourhood_id"),
});

export const wsibRegistryCohortBak20261016T1818Z = pgTable("wsib_registry_cohort_bak_20261016t1818z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const lifecycleTransitions = pgTable("lifecycle_transitions", {
	id: serial().primaryKey().notNull(),
	leadId: text("lead_id").notNull(),
	fromPhase: varchar("from_phase", { length: 20 }),
	toPhase: varchar("to_phase", { length: 20 }).notNull(),
	fromSeq: integer("from_seq"),
	toSeq: integer("to_seq"),
	transitionedAt: timestamp("transitioned_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	permitType: varchar("permit_type", { length: 50 }),
	projectType: varchar("project_type", { length: 50 }),
	coaTypeClass: varchar("coa_type_class", { length: 30 }),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	neighbourhoodId: bigint("neighbourhood_id", { mode: "number" }),
}, (table) => [
	index("idx_lifecycle_transitions_lead").using("btree", table.leadId.asc().nullsLast().op("text_ops")),
	index("idx_lifecycle_transitions_phase").using("btree", table.fromPhase.asc().nullsLast().op("text_ops"), table.toPhase.asc().nullsLast().op("text_ops")),
	index("idx_lifecycle_transitions_seq").using("btree", table.fromSeq.asc().nullsLast().op("int4_ops"), table.toSeq.asc().nullsLast().op("int4_ops")).where(sql`(from_seq IS NOT NULL)`),
	index("lifecycle_transitions_coa_lag_idx").using("btree", table.leadId.asc().nullsLast().op("int4_ops"), table.transitionedAt.asc().nullsLast().op("timestamptz_ops"), table.id.asc().nullsLast().op("timestamptz_ops")).where(sql`(lead_id ~~ 'coa:%'::text)`),
	uniqueIndex("uix_lifecycle_transitions_idempotency").using("btree", table.leadId.asc().nullsLast().op("text_ops"), table.transitionedAt.asc().nullsLast().op("text_ops")),
	check("lifecycle_transitions_lead_id_check", sql`lead_id ~ '^(permit|coa):.+$'::text`),
]);

export const addressPointsCohortBak20261017T1801Z = pgTable("address_points_cohort_bak_20261017t1801z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const parcelsCohortBak20261017T1802Z = pgTable("parcels_cohort_bak_20261017t1802z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const trackedProjects = pgTable("tracked_projects", {
	id: serial().primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	permitNum: varchar("permit_num", { length: 30 }),
	revisionNum: varchar("revision_num", { length: 10 }),
	tradeSlug: varchar("trade_slug", { length: 50 }).notNull(),
	status: varchar({ length: 50 }).default('claimed_unverified').notNull(),
	claimedAt: timestamp("claimed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	lastNotifiedUrgency: varchar("last_notified_urgency", { length: 50 }),
	lastNotifiedStalled: boolean("last_notified_stalled").default(false),
	leadId: text("lead_id"),
	notifiedDecisionRendered: boolean("notified_decision_rendered").default(false).notNull(),
}, (table) => [
	index("idx_tracked_projects_permit").using("btree", table.permitNum.asc().nullsLast().op("text_ops"), table.revisionNum.asc().nullsLast().op("text_ops")),
	index("idx_tracked_projects_user").using("btree", table.userId.asc().nullsLast().op("timestamptz_ops"), table.claimedAt.desc().nullsFirst().op("timestamptz_ops")),
	uniqueIndex("uniq_tracked_projects_lead_id").using("btree", table.leadId.asc().nullsLast().op("text_ops")).where(sql`(lead_id IS NOT NULL)`),
	uniqueIndex("uq_tracked_user_coa_trade").using("btree", table.userId.asc().nullsLast().op("uuid_ops"), table.leadId.asc().nullsLast().op("uuid_ops"), table.tradeSlug.asc().nullsLast().op("uuid_ops")).where(sql`(lead_id ~~ 'coa:%'::text)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_tracked_projects_user"
		}).onDelete("cascade"),
	unique("uq_tracked_user_permit_trade").on(table.userId, table.permitNum, table.revisionNum, table.tradeSlug),
	pgPolicy("tracked_projects_select_own", { as: "permissive", for: "select", to: ["public"], using: sql`(auth.uid() = user_id)` }),
	check("chk_tracked_projects_lead_id_format", sql`(lead_id IS NULL) OR (lead_id ~ '^(permit|coa):.+$'::text)`),
	check("chk_tracked_status", sql`(status)::text = ANY (ARRAY[('saved'::character varying)::text, ('claimed_unverified'::character varying)::text, ('claimed'::character varying)::text, ('verified'::character varying)::text, ('archived'::character varying)::text, ('expired'::character varying)::text])`),
]);

export const wsibRegistryCohortBak20261017T1803Z = pgTable("wsib_registry_cohort_bak_20261017t1803z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const permitsCohortBak20261017T1640Z = pgTable("permits_cohort_bak_20261017t1640z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const parcelsCohortBak20261017T1650Z = pgTable("parcels_cohort_bak_20261017t1650z", {
	id: integer().primaryKey().notNull(),
	costFbTotal: numeric("cost_fb_total", { precision: 12, scale:  2 }),
});

export const ravinesCohortBak20261017T2126Z = pgTable("ravines_cohort_bak_20261017t2126z", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	sourceId: bigint("source_id", { mode: "number" }).primaryKey().notNull(),
	sourceDatasetVersion: text("source_dataset_version"),
});

export const parcelsCohortBak20261017T2126Z = pgTable("parcels_cohort_bak_20261017t2126z", {
	id: integer().primaryKey().notNull(),
	centroidLat: numeric("centroid_lat", { precision: 10, scale:  7 }),
});

export const parcelsCohortBak20261017T2127Z = pgTable("parcels_cohort_bak_20261017t2127z", {
	id: integer().primaryKey().notNull(),
	ravineDatasetVersionWhenEnriched: text("ravine_dataset_version_when_enriched"),
});

export const entitiesCohortBak20261021T1329Z = pgTable("entities_cohort_bak_20261021t1329z", {
	id: integer().primaryKey().notNull(),
	isWsibRegistered: boolean("is_wsib_registered"),
});

export const wsibRegistryCohortBak20261017T1804Z = pgTable("wsib_registry_cohort_bak_20261017t1804z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const parcelsCohortBak20261017T2129Z = pgTable("parcels_cohort_bak_20261017t2129z", {
	id: integer().primaryKey().notNull(),
	heritageDatasetVersionWhenEnriched: text("heritage_dataset_version_when_enriched"),
});

export const logicVariables = pgTable("logic_variables", {
	variableKey: varchar("variable_key", { length: 100 }).primaryKey().notNull(),
	variableValue: numeric("variable_value"),
	description: text(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	variableValueJson: jsonb("variable_value_json"),
});

export const permitsCohortBak20261018T0235Z = pgTable("permits_cohort_bak_20261018t0235z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const parcelsCohortBak20261002T2344Z = pgTable("parcels_cohort_bak_20261002t2344z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const parcelsCohortBak20261018T0236Z = pgTable("parcels_cohort_bak_20261018t0236z", {
	id: integer().primaryKey().notNull(),
	ravineDatasetVersionWhenEnriched: text("ravine_dataset_version_when_enriched"),
});

export const permitsCohortBak20261017T2130Z = pgTable("permits_cohort_bak_20261017t2130z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	neighbourhoodId: integer("neighbourhood_id"),
});

export const parcelsCohortBak20261005T2032Z = pgTable("parcels_cohort_bak_20261005t2032z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const permitParcelsCohortBak20261017T2131Z = pgTable("permit_parcels_cohort_bak_20261017t2131z", {
	id: integer().primaryKey().notNull(),
	confidence: numeric({ precision: 3, scale:  2 }),
});

export const wsibRegistryCohortBak20261017T2133Z = pgTable("wsib_registry_cohort_bak_20261017t2133z", {
	id: integer().primaryKey().notNull(),
	matchConfidence: numeric("match_confidence", { precision: 3, scale:  2 }),
});

export const parcelsCohortBak20261018T0237Z = pgTable("parcels_cohort_bak_20261018t0237z", {
	id: integer().primaryKey().notNull(),
	heritageDatasetVersionWhenEnriched: text("heritage_dataset_version_when_enriched"),
});

export const parcelsCohortBak20261018T0238Z = pgTable("parcels_cohort_bak_20261018t0238z", {
	id: integer().primaryKey().notNull(),
	costFbTotal: numeric("cost_fb_total", { precision: 12, scale:  2 }),
});

export const addressPointsCohortBak20261018T0239Z = pgTable("address_points_cohort_bak_20261018t0239z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const parcelsCohortBak20261018T0240Z = pgTable("parcels_cohort_bak_20261018t0240z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const wsibRegistryCohortBak20261018T0241Z = pgTable("wsib_registry_cohort_bak_20261018t0241z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const parcelsCohortBak20261009T0408Z = pgTable("parcels_cohort_bak_20261009t0408z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const parcelsCohortBak20261009T1152Z = pgTable("parcels_cohort_bak_20261009t1152z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const parcelAddressPointsRetiredBak20261003 = pgTable("parcel_address_points_retired_bak_20261003", {
	parcelId: integer("parcel_id"),
	addressPointId: integer("address_point_id"),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }),
});

export const entitiesCohortBak20261017T2136Z = pgTable("entities_cohort_bak_20261017t2136z", {
	id: integer().primaryKey().notNull(),
	isWsibRegistered: boolean("is_wsib_registered"),
});

export const wsibRegistryCohortBak20261018T0242Z = pgTable("wsib_registry_cohort_bak_20261018t0242z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const wsibRegistryCohortBak20261022T2058Z = pgTable("wsib_registry_cohort_bak_20261022t2058z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const parcelsCohortBak20261022T2100Z = pgTable("parcels_cohort_bak_20261022t2100z", {
	id: integer().primaryKey().notNull(),
	isCornerLot: boolean("is_corner_lot"),
});

export const parcelsCohortBak20261014T0115Z = pgTable("parcels_cohort_bak_20261014t0115z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const parcelsCohortBak20261014T1130Z = pgTable("parcels_cohort_bak_20261014t1130z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const permitInspections = pgTable("permit_inspections", {
	id: serial().primaryKey().notNull(),
	permitNum: varchar("permit_num", { length: 30 }).notNull(),
	stageName: text("stage_name").notNull(),
	status: varchar({ length: 20 }).notNull(),
	inspectionDate: date("inspection_date"),
	scrapedAt: timestamp("scraped_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_permit_inspections_outstanding").using("btree", table.permitNum.asc().nullsLast().op("text_ops")).where(sql`((status)::text = 'Outstanding'::text)`),
	index("idx_permit_inspections_permit_num").using("btree", table.permitNum.asc().nullsLast().op("text_ops")),
	unique("uq_permit_inspection").on(table.permitNum, table.stageName),
]);

export const ravinesCohortBak20261022T2320Z = pgTable("ravines_cohort_bak_20261022t2320z", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	sourceId: bigint("source_id", { mode: "number" }).primaryKey().notNull(),
	sourceDatasetVersion: text("source_dataset_version"),
});

export const wsibRegistryCohortBak20261022T2322Z = pgTable("wsib_registry_cohort_bak_20261022t2322z", {
	id: integer().primaryKey().notNull(),
	matchConfidence: numeric("match_confidence", { precision: 3, scale:  2 }),
});

export const parcelsCohortBak20261022T2325Z = pgTable("parcels_cohort_bak_20261022t2325z", {
	id: integer().primaryKey().notNull(),
	centroidLat: numeric("centroid_lat", { precision: 10, scale:  7 }),
});

export const permitParcelsCohortBak20261022T2326Z = pgTable("permit_parcels_cohort_bak_20261022t2326z", {
	id: integer().primaryKey().notNull(),
	confidence: numeric({ precision: 3, scale:  2 }),
});

export const parcelsCohortBak20261022T2327Z = pgTable("parcels_cohort_bak_20261022t2327z", {
	id: integer().primaryKey().notNull(),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
});

export const parcelsCohortBak20261017T2138Z = pgTable("parcels_cohort_bak_20261017t2138z", {
	id: integer().primaryKey().notNull(),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
});

export const parcelsCohortBak20261021T1331Z = pgTable("parcels_cohort_bak_20261021t1331z", {
	id: integer().primaryKey().notNull(),
	costFbTotal: numeric("cost_fb_total", { precision: 12, scale:  2 }),
});

export const coaApplicationsCohortBak20261021T1332Z = pgTable("coa_applications_cohort_bak_20261021t1332z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
});

export const wsibRegistryCohortBak20261017T2208Z = pgTable("wsib_registry_cohort_bak_20261017t2208z", {
	id: integer().primaryKey().notNull(),
	matchConfidence: numeric("match_confidence", { precision: 3, scale:  2 }),
});

export const coaApplicationsCohortBak20261021T1333Z = pgTable("coa_applications_cohort_bak_20261021t1333z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
	status: varchar({ length: 50 }),
});

export const permitsCohortBak20261017T2211Z = pgTable("permits_cohort_bak_20261017t2211z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const lifecycleStatusHistoryCohortBak20261021T1333Z = pgTable("lifecycle_status_history_cohort_bak_20261021t1333z", {
	dk: text(),
	nk: text(),
});

export const parcelsCohortBak20261017T2226Z = pgTable("parcels_cohort_bak_20261017t2226z", {
	id: integer().primaryKey().notNull(),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
});

export const parcelsCohortBak20261018T0437Z = pgTable("parcels_cohort_bak_20261018t0437z", {
	id: integer().primaryKey().notNull(),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
});

export const parcelsCohortBak20261018T0040Z = pgTable("parcels_cohort_bak_20261018t0040z", {
	id: integer().primaryKey().notNull(),
	isCornerLot: boolean("is_corner_lot"),
});

export const pipelineSchedules = pgTable("pipeline_schedules", {
	pipeline: text().notNull(),
	cadence: text().default('Daily').notNull(),
	cronExpression: text("cron_expression"),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow(),
	enabled: boolean().default(true).notNull(),
	chainId: text("chain_id"),
}, (table) => [
	uniqueIndex("idx_pipeline_schedules_scope").using("btree", sql`pipeline`, sql`COALESCE(chain_id, '__ALL__'::text)`),
	check("pipeline_schedules_chain_id_check", sql`(chain_id = ANY (ARRAY['permits'::text, 'coa'::text, 'sources'::text, 'entities'::text])) OR (chain_id IS NULL)`),
]);

export const wsibRegistryCohortBak20261022T2059Z = pgTable("wsib_registry_cohort_bak_20261022t2059z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const entitiesCohortBak20261022T2323Z = pgTable("entities_cohort_bak_20261022t2323z", {
	id: integer().primaryKey().notNull(),
	isWsibRegistered: boolean("is_wsib_registered"),
});

export const scraperQueue = pgTable("scraper_queue", {
	yearSeq: varchar("year_seq", { length: 20 }).primaryKey().notNull(),
	permitType: text("permit_type").notNull(),
	claimedAt: timestamp("claimed_at", { withTimezone: true, mode: 'string' }),
	claimedBy: text("claimed_by"),
	completedAt: timestamp("completed_at", { withTimezone: true, mode: 'string' }),
	status: varchar({ length: 20 }).default('pending').notNull(),
	errorMsg: text("error_msg"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_scraper_queue_pending").using("btree", table.createdAt.asc().nullsLast().op("timestamptz_ops")).where(sql`((status)::text = 'pending'::text)`),
	check("scraper_queue_status_check", sql`(status)::text = ANY (ARRAY[('pending'::character varying)::text, ('claimed'::character varying)::text, ('completed'::character varying)::text, ('failed'::character varying)::text])`),
]);

export const coaApplicationsCohortBak20261021T1335Z = pgTable("coa_applications_cohort_bak_20261021t1335z", {
	id: integer().primaryKey().notNull(),
	bylawMaxFsi: numeric("bylaw_max_fsi", { precision: 6, scale:  3 }),
});

export const tradeMappingRules = pgTable("trade_mapping_rules", {
	id: serial().primaryKey().notNull(),
	tradeId: integer("trade_id").notNull(),
	tier: integer().notNull(),
	matchField: varchar("match_field", { length: 50 }).notNull(),
	matchPattern: varchar("match_pattern", { length: 500 }).notNull(),
	confidence: numeric({ precision: 3, scale:  2 }).notNull(),
	phaseStart: integer("phase_start"),
	phaseEnd: integer("phase_end"),
	isActive: boolean("is_active").default(true).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_trade_mapping_rules_tier").using("btree", table.tier.asc().nullsLast().op("int4_ops"), table.isActive.asc().nullsLast().op("int4_ops")),
	index("idx_trade_mapping_rules_trade").using("btree", table.tradeId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.tradeId],
			foreignColumns: [trades.id],
			name: "trade_mapping_rules_trade_id_fkey"
		}),
	check("trade_mapping_rules_confidence_check", sql`(confidence >= (0)::numeric) AND (confidence <= (1)::numeric)`),
	check("trade_mapping_rules_tier_check", sql`tier = ANY (ARRAY[1, 2, 3])`),
]);

export const trades = pgTable("trades", {
	id: serial().primaryKey().notNull(),
	slug: varchar({ length: 50 }).notNull(),
	name: varchar({ length: 100 }).notNull(),
	icon: varchar({ length: 50 }),
	color: varchar({ length: 7 }),
	sortOrder: integer("sort_order"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	kind: text().default('construction').notNull(),
	seq: integer(),
	costBasis: text("cost_basis").default('per_sqft').notNull(),
}, (table) => [
	unique("trades_slug_key").on(table.slug),
	check("trades_cost_basis_check", sql`cost_basis = ANY (ARRAY['per_sqft'::text, 'per_unit'::text, 'fixed'::text, 'rental'::text, 'commission'::text])`),
	check("trades_kind_check", sql`kind = ANY (ARRAY['construction'::text, 'service'::text, 'persona'::text, 'deprecated'::text])`),
]);

export const wsibRegistryCohortBak20261019T1204Z = pgTable("wsib_registry_cohort_bak_20261019t1204z", {
	id: integer().primaryKey().notNull(),
	matchConfidence: numeric("match_confidence", { precision: 3, scale:  2 }),
});

export const ravinesCohortBak20261019T1202Z = pgTable("ravines_cohort_bak_20261019t1202z", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	sourceId: bigint("source_id", { mode: "number" }).primaryKey().notNull(),
	sourceDatasetVersion: text("source_dataset_version"),
});

export const parcelsCohortBak20261019T1207Z = pgTable("parcels_cohort_bak_20261019t1207z", {
	id: integer().primaryKey().notNull(),
	centroidLat: numeric("centroid_lat", { precision: 10, scale:  7 }),
});

export const permitParcelsCohortBak20261019T1208Z = pgTable("permit_parcels_cohort_bak_20261019t1208z", {
	id: integer().primaryKey().notNull(),
	confidence: numeric({ precision: 3, scale:  2 }),
});

export const parcelsCohortBak20261019T1209Z = pgTable("parcels_cohort_bak_20261019t1209z", {
	id: integer().primaryKey().notNull(),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
});

export const entitiesCohortBak20261019T1205Z = pgTable("entities_cohort_bak_20261019t1205z", {
	id: integer().primaryKey().notNull(),
	isWsibRegistered: boolean("is_wsib_registered"),
});

export const zoningBuildingSetbackOverlay = pgTable("zoning_building_setback_overlay", {
	id: serial().primaryKey().notNull(),
	sourceId: integer("source_id").notNull(),
	objectid: integer(),
	znString: text("zn_string"),
	ch600AreaType: integer("ch600_area_type"),
	bylawSectionLink: text("bylaw_section_link"),
	geometry: jsonb().notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
	sourceDatasetVersion: timestamp("source_dataset_version", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_zoning_building_setback_overlay_geom").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("zoning_building_setback_overlay_source_id_key").on(table.sourceId),
]);

export const wsibRegistryCohortBak20261005T1818Z = pgTable("wsib_registry_cohort_bak_20261005t1818z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const wsibRegistryCohortBak20261005T1817Z = pgTable("wsib_registry_cohort_bak_20261005t1817z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const zoningPolicyRoadOverlay = pgTable("zoning_policy_road_overlay", {
	id: serial().primaryKey().notNull(),
	sourceId: integer("source_id").notNull(),
	roadName: text("road_name"),
	geometry: jsonb().notNull(),
	geom: geometry({ type: "multilinestring", srid: 4326 }).notNull(),
	sourceDatasetVersion: timestamp("source_dataset_version", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_zoning_policy_road_overlay_geom").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("zoning_policy_road_overlay_source_id_key").on(table.sourceId),
]);

export const zoningPolicyAreaOverlay = pgTable("zoning_policy_area_overlay", {
	id: serial().primaryKey().notNull(),
	sourceId: integer("source_id").notNull(),
	policyId: text("policy_id"),
	chapter200Ref: text("chapter_200_ref"),
	exceptionLink: text("exception_link"),
	geometry: jsonb().notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
	sourceDatasetVersion: timestamp("source_dataset_version", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_zoning_policy_area_overlay_geom").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("zoning_policy_area_overlay_source_id_key").on(table.sourceId),
]);

export const permitsCohortBak20261019T1210Z = pgTable("permits_cohort_bak_20261019t1210z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	neighbourhoodId: integer("neighbourhood_id"),
});

export const permitsCohortBak20261019T1211Z = pgTable("permits_cohort_bak_20261019t1211z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const parcels = pgTable("parcels", {
	id: serial().primaryKey().notNull(),
	parcelId: varchar("parcel_id", { length: 20 }).notNull(),
	featureType: varchar("feature_type", { length: 20 }),
	addressNumber: varchar("address_number", { length: 20 }),
	linearNameFull: varchar("linear_name_full", { length: 200 }),
	addrNumNormalized: varchar("addr_num_normalized", { length: 20 }),
	streetNameNormalized: varchar("street_name_normalized", { length: 200 }),
	streetTypeNormalized: varchar("street_type_normalized", { length: 20 }),
	statedAreaRaw: varchar("stated_area_raw", { length: 100 }),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
	lotSizeSqft: numeric("lot_size_sqft", { precision: 12, scale:  2 }),
	frontageM: numeric("frontage_m", { precision: 8, scale:  2 }),
	frontageFt: numeric("frontage_ft", { precision: 8, scale:  2 }),
	depthM: numeric("depth_m", { precision: 8, scale:  2 }),
	depthFt: numeric("depth_ft", { precision: 8, scale:  2 }),
	geometry: jsonb(),
	dateEffective: date("date_effective"),
	dateExpiry: date("date_expiry"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	centroidLat: numeric("centroid_lat", { precision: 10, scale:  7 }),
	centroidLng: numeric("centroid_lng", { precision: 10, scale:  7 }),
	isIrregular: boolean("is_irregular").default(false),
	geom: geometry({ type: "geometry", srid: 4326 }),
	zoningClass: text("zoning_class"),
	zoningZnString: text("zoning_zn_string"),
	zoningGenZone: integer("zoning_gen_zone"),
	zoningHolding: text("zoning_holding"),
	zoneStatus: integer("zone_status"),
	bylawMaxFsi: numeric("bylaw_max_fsi", { precision: 6, scale:  3 }),
	bylawMaxCoveragePct: numeric("bylaw_max_coverage_pct", { precision: 5, scale:  2 }),
	bylawMaxHeightM: numeric("bylaw_max_height_m", { precision: 8, scale:  2 }),
	bylawMaxStories: integer("bylaw_max_stories"),
	bylawMaxUnits: integer("bylaw_max_units"),
	bylawMaxDensity: numeric("bylaw_max_density", { precision: 10, scale:  2 }),
	bylawMinFrontageM: numeric("bylaw_min_frontage_m", { precision: 8, scale:  2 }),
	bylawMinAreaSqm: integer("bylaw_min_area_sqm"),
	bylawStandardSetbackM: numeric("bylaw_standard_setback_m", { precision: 8, scale:  2 }),
	bylawPctCommercialMax: numeric("bylaw_pct_commercial_max", { precision: 5, scale:  2 }),
	bylawPctResidentialMax: numeric("bylaw_pct_residential_max", { precision: 5, scale:  2 }),
	bylawPctEmploymentMax: numeric("bylaw_pct_employment_max", { precision: 5, scale:  2 }),
	bylawPctOfficeMax: numeric("bylaw_pct_office_max", { precision: 5, scale:  2 }),
	exceptionNumber: integer("exception_number"),
	exceptionText: text("exception_text"),
	bylawChapter: text("bylaw_chapter"),
	bylawSection: text("bylaw_section"),
	bylawExceptionRef: text("bylaw_exception_ref"),
	inPolicyArea: boolean("in_policy_area"),
	onPolicyRoad: boolean("on_policy_road"),
	inRoomingHouseOverlay: boolean("in_rooming_house_overlay"),
	inParkingZoneOverlay: boolean("in_parking_zone_overlay"),
	inBuildingSetbackOverlay: boolean("in_building_setback_overlay"),
	onPriorityRetail: boolean("on_priority_retail"),
	inQueenstwEatOverlay: boolean("in_queenstw_eat_overlay"),
	zoningOverlays: jsonb("zoning_overlays"),
	zoningBaseSourceId: integer("zoning_base_source_id"),
	zoningDominantAreaShare: numeric("zoning_dominant_area_share", { precision: 5, scale:  4 }),
	zoningIsAmbiguous: boolean("zoning_is_ambiguous"),
	zoningBaseSourceDatasetVersion: timestamp("zoning_base_source_dataset_version", { withTimezone: true, mode: 'string' }),
	zoningEnrichedAt: timestamp("zoning_enriched_at", { withTimezone: true, mode: 'string' }),
	isInRavineProtectionArea: boolean("is_in_ravine_protection_area").default(false).notNull(),
	ravineDistanceM: doublePrecision("ravine_distance_m"),
	ravineDatasetVersionWhenEnriched: text("ravine_dataset_version_when_enriched"),
	isHeritageDesignated: boolean("is_heritage_designated").default(false).notNull(),
	heritageDesignationType: text("heritage_designation_type"),
	heritageDesignationDate: date("heritage_designation_date"),
	heritageDatasetVersionWhenEnriched: text("heritage_dataset_version_when_enriched"),
	isCornerLot: boolean("is_corner_lot").default(false).notNull(),
	isThroughLot: boolean("is_through_lot").default(false).notNull(),
	primaryFrontageStreetName: text("primary_frontage_street_name"),
	centrelineDatasetVersionWhenEnriched: text("centreline_dataset_version_when_enriched"),
	lotSizeConfidence: text("lot_size_confidence"),
	lotSizeBasis: text("lot_size_basis"),
	maxBuildSetbackBasis: text("max_build_setback_basis"),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
	maxBuildWidthM: numeric("max_build_width_m", { precision: 8, scale:  2 }),
	maxBuildLengthM: numeric("max_build_length_m", { precision: 8, scale:  2 }),
	maxBuildHeightM: numeric("max_build_height_m", { precision: 8, scale:  2 }),
	maxBuildStories: integer("max_build_stories"),
	maxBuildBasis: text("max_build_basis"),
	maxBuildableGfaSqm: numeric("max_buildable_gfa_sqm", { precision: 12, scale:  2 }),
	maxBuildableGfaBasis: text("max_buildable_gfa_basis"),
	maxBuildConfidence: text("max_build_confidence"),
	maxGardenSuiteGfaSqm: numeric("max_garden_suite_gfa_sqm", { precision: 8, scale:  2 }),
	gardenSuiteFits: boolean("garden_suite_fits").default(false).notNull(),
	envelopeConstrained: boolean("envelope_constrained").default(false).notNull(),
	envelopeConstraintReason: text("envelope_constraint_reason"),
	imageryRoofFootprintSqm: numeric("imagery_roof_footprint_sqm", { precision: 12, scale:  2 }),
	existingStories: integer("existing_stories"),
	existingHeightM: numeric("existing_height_m", { precision: 8, scale:  2 }),
	imageryRoofGfaSqm: numeric("imagery_roof_gfa_sqm", { precision: 12, scale:  2 }),
	existingWidthM: numeric("existing_width_m", { precision: 8, scale:  2 }),
	existingLengthM: numeric("existing_length_m", { precision: 8, scale:  2 }),
	existingStructureConfidence: text("existing_structure_confidence"),
	existingOtherStructuresCount: integer("existing_other_structures_count"),
	existingOtherStructuresSqm: numeric("existing_other_structures_sqm", { precision: 12, scale:  2 }),
	existingGreenspaceSqm: numeric("existing_greenspace_sqm", { precision: 12, scale:  2 }),
	maxNewbuildCoaGfaSqm: numeric("max_newbuild_coa_gfa_sqm", { precision: 12, scale:  2 }),
	curBasementGfaSqm: numeric("cur_basement_gfa_sqm", { precision: 12, scale:  2 }),
	curStoreyGfaSqm: numeric("cur_storey_gfa_sqm", { precision: 12, scale:  2 }),
	curInteriorRenoGfaSqm: numeric("cur_interior_reno_gfa_sqm", { precision: 12, scale:  2 }),
	curEstKitchenGfaSqm: numeric("cur_est_kitchen_gfa_sqm", { precision: 12, scale:  2 }),
	curEstBathGfaSqm: numeric("cur_est_bath_gfa_sqm", { precision: 12, scale:  2 }),
	maxBuildStoriesBasis: text("max_build_stories_basis"),
	abutsLaneway: boolean("abuts_laneway").default(false).notNull(),
	maxGarageGfaSqm: numeric("max_garage_gfa_sqm", { precision: 12, scale:  2 }),
	garageCapacityCars: integer("garage_capacity_cars"),
	garageConstraintReason: text("garage_constraint_reason"),
	garagePermission: text("garage_permission"),
	maxLanewaySuiteGfaSqm: numeric("max_laneway_suite_gfa_sqm", { precision: 12, scale:  2 }),
	maxRearSuiteGfaSqm: numeric("max_rear_suite_gfa_sqm", { precision: 12, scale:  2 }),
	rearSuiteType: text("rear_suite_type"),
	rearSuitePermission: text("rear_suite_permission"),
	curFloorGfaSqm: numeric("cur_floor_gfa_sqm", { precision: 12, scale:  2 }),
	curPot2StoryGfaSqm: numeric("cur_pot_2story_gfa_sqm", { precision: 12, scale:  2 }),
	curPot3StoryGfaSqm: numeric("cur_pot_3story_gfa_sqm", { precision: 12, scale:  2 }),
	curGfaRangeBasis: text("cur_gfa_range_basis"),
	existingDataQualityFlag: text("existing_data_quality_flag"),
	maxBuildStoriesAggressive: integer("max_build_stories_aggressive"),
	marketExceedsBylaw: boolean("market_exceeds_bylaw").default(false).notNull(),
	neighbourhoodId: integer("neighbourhood_id"),
	neighbourhoodCostPremium: numeric("neighbourhood_cost_premium", { precision: 4, scale:  2 }),
	optAorStoreys: integer("opt_aor_storeys"),
	optAorGfaSqm: numeric("opt_aor_gfa_sqm"),
	optAorUnits: integer("opt_aor_units"),
	optCoaStoreys: integer("opt_coa_storeys"),
	optCoaGfaSqm: numeric("opt_coa_gfa_sqm"),
	optSuiteType: text("opt_suite_type"),
	optSuiteFitsFull: boolean("opt_suite_fits_full"),
	optBindingConstraint: text("opt_binding_constraint"),
	optConfigConfidence: text("opt_config_confidence"),
	optimalConfig: jsonb("optimal_config"),
	nearbyBuildsSummary: jsonb("nearby_builds_summary"),
	comparableBuilds: jsonb("comparable_builds"),
	compCount: integer("comp_count"),
	compDominantBuild: text("comp_dominant_build"),
	compBuildRatioP50: numeric("comp_build_ratio_p50"),
	compFsiP50: numeric("comp_fsi_p50"),
	curGfaLowSqm: numeric("cur_gfa_low_sqm"),
	curGfaHighSqm: numeric("cur_gfa_high_sqm"),
	curStoreysRange: text("cur_storeys_range"),
	curGfaBandBasis: text("cur_gfa_band_basis"),
	parcelCostMenu: jsonb("parcel_cost_menu"),
	costFbTotal: numeric("cost_fb_total", { precision: 12, scale:  2 }),
	costCoaTotal: numeric("cost_coa_total", { precision: 12, scale:  2 }),
	costSolarTotal: numeric("cost_solar_total", { precision: 12, scale:  2 }),
	costGardenSuiteTotal: numeric("cost_garden_suite_total", { precision: 12, scale:  2 }),
	costLanewaySuiteTotal: numeric("cost_laneway_suite_total", { precision: 12, scale:  2 }),
	costGarageTotal: numeric("cost_garage_total", { precision: 12, scale:  2 }),
	costGutTotal: numeric("cost_gut_total", { precision: 12, scale:  2 }),
	costAdditionTotal: numeric("cost_addition_total", { precision: 12, scale:  2 }),
	costKitchenPerSqm: numeric("cost_kitchen_per_sqm", { precision: 10, scale:  2 }),
	costBathPerSqm: numeric("cost_bath_per_sqm", { precision: 10, scale:  2 }),
	costBasementPerSqm: numeric("cost_basement_per_sqm", { precision: 10, scale:  2 }),
	costBasementUnderpinPerSqm: numeric("cost_basement_underpin_per_sqm", { precision: 10, scale:  2 }),
	maxBuildFsi: numeric("max_build_fsi", { precision: 6, scale:  3 }),
	coaFsi: numeric("coa_fsi", { precision: 6, scale:  3 }),
	realizedFsiP90: numeric("realized_fsi_p90", { precision: 6, scale:  3 }),
	lotSizeSource: text("lot_size_source"),
	massingEnrichedAt: timestamp("massing_enriched_at", { withTimezone: true, mode: 'string' }),
	inSixplexArea: boolean("in_sixplex_area"),
	sixplexAreaType: smallint("sixplex_area_type"),
	sixplexMembershipBasis: text("sixplex_membership_basis"),
}, (table) => [
	index("idx_parcels_address").using("btree", table.addrNumNormalized.asc().nullsLast().op("text_ops"), table.streetNameNormalized.asc().nullsLast().op("text_ops")),
	index("idx_parcels_centroid").using("btree", table.centroidLat.asc().nullsLast().op("numeric_ops"), table.centroidLng.asc().nullsLast().op("numeric_ops")).where(sql`(centroid_lat IS NOT NULL)`),
	index("idx_parcels_feature_type").using("btree", table.featureType.asc().nullsLast().op("text_ops")),
	index("idx_parcels_geom_gist").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	index("idx_parcels_massing_enriched_at_null").using("btree", table.id.asc().nullsLast().op("int4_ops")).where(sql`(massing_enriched_at IS NULL)`),
	index("idx_parcels_street_name").using("btree", table.streetNameNormalized.asc().nullsLast().op("text_ops")),
	unique("parcels_parcel_id_key").on(table.parcelId),
	check("parcels_heritage_designation_type_check", sql`(heritage_designation_type IS NULL) OR (heritage_designation_type = ANY (ARRAY['part_iv_individual'::text, 'part_v_hcd'::text]))`),
	check("parcels_sixplex_membership_basis_check", sql`(sixplex_membership_basis IS NULL) OR (sixplex_membership_basis = ANY (ARRAY['gis_in'::text, 'gis_out_ward_out'::text, 'gis_hole_ward_in'::text, 'gis_edge_ward_in'::text, 'straddle'::text, 'no_geom'::text])))) NOT VALID`),
	check("parcels_sixplex_membership_consistency", sql`((sixplex_membership_basis IS NULL) AND (in_sixplex_area IS NULL) AND (sixplex_area_type IS NULL)) OR ((sixplex_membership_basis = 'gis_in'::text) AND (in_sixplex_area IS TRUE) AND (sixplex_area_type = ANY (ARRAY[3, 4]))) OR ((sixplex_membership_basis = 'gis_out_ward_out'::text) AND (in_sixplex_area IS FALSE) AND (sixplex_area_type IS NULL)) OR ((sixplex_membership_basis = ANY (ARRAY['gis_hole_ward_in'::text, 'gis_edge_ward_in'::text, 'straddle'::text, 'no_geom'::text])) AND (in_sixplex_area IS NULL) AND (sixplex_area_type IS NULL)))) NOT VALID`),
]);

export const mediaAssets = pgTable("media_assets", {
	assetId: uuid("asset_id").primaryKey().notNull(),
	kind: text().notNull(),
	path: text().notNull(),
	mime: text().notNull(),
	bytes: integer().notNull(),
	alt: text().notNull(),
	scenarioKey: text("scenario_key"),
	position: integer(),
	rule: jsonb(),
	uploadedBy: uuid("uploaded_by"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	role: text().default('main').notNull(),
	conceptAssetId: uuid("concept_asset_id"),
}, (table) => [
	uniqueIndex("media_assets_blueprint_order").using("btree", table.conceptAssetId.asc().nullsLast().op("int4_ops"), table.position.asc().nullsLast().op("uuid_ops")).where(sql`(kind = 'blueprint'::text)`),
	uniqueIndex("media_assets_report_order").using("btree", table.scenarioKey.asc().nullsLast().op("int4_ops"), table.rule.asc().nullsLast().op("int4_ops"), table.role.asc().nullsLast().op("int4_ops"), table.position.asc().nullsLast().op("int4_ops")).where(sql`(kind = 'report_image'::text)`),
	foreignKey({
			columns: [table.conceptAssetId],
			foreignColumns: [table.assetId],
			name: "media_assets_concept_asset_fk"
		}).onDelete("restrict"),
	foreignKey({
			columns: [table.uploadedBy],
			foreignColumns: [users.id],
			name: "media_assets_uploaded_by_fkey"
		}).onDelete("set null"),
	unique("media_assets_path_key").on(table.path),
	pgPolicy("media_assets_select_admin", { as: "permissive", for: "select", to: ["authenticated"], using: sql`(EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = ( SELECT auth.uid() AS uid)) AND (profiles.is_admin = true))))` }),
	check("media_assets_alt_check", sql`(length(alt) >= 1) AND (length(alt) <= 500)`),
	check("media_assets_blueprint_shape", sql`(kind <> 'blueprint'::text) OR ((concept_asset_id IS NOT NULL) AND (scenario_key IS NULL) AND (rule IS NULL) AND ("position" IS NOT NULL) AND (("position" >= 1) AND ("position" <= 5)))`),
	check("media_assets_bytes_check", sql`bytes > 0`),
	check("media_assets_kind_check", sql`kind = ANY (ARRAY['report_image'::text, 'ad_creative'::text, 'blueprint'::text])`),
	check("media_assets_link_blueprint_only", sql`(kind = 'blueprint'::text) OR (concept_asset_id IS NULL)`),
	check("media_assets_mime_check", sql`mime = ANY (ARRAY['image/png'::text, 'image/jpeg'::text, 'image/webp'::text])`),
	check("media_assets_position_check", sql`"position" >= 0`),
	check("media_assets_report_image_placed", sql`(kind <> 'report_image'::text) OR ((scenario_key IS NOT NULL) AND ("position" IS NOT NULL))`),
	check("media_assets_role_kind_pair", sql`((kind = 'blueprint'::text) = (role = 'blueprint'::text)) AND ((role <> 'concept'::text) OR (kind = 'report_image'::text))`),
	check("media_assets_role_known", sql`role = ANY (ARRAY['main'::text, 'concept'::text, 'blueprint'::text])`),
	check("media_assets_rule_check", sql`(rule IS NULL) OR (jsonb_typeof(rule) = 'object'::text)`),
	check("media_assets_rule_report_only", sql`(kind = 'report_image'::text) OR (rule IS NULL)`),
]);

// task-97 (MB-42, migration 342, PLAN-97-v4 section 5): hand-written in the introspect form of the 335 and 341 blocks (bd4cfbad8, b8ccecc2a); the lane runs no
// database. J6 (task-100) runs npm run db:generate on the test stack and diffs this block (a mismatch is a fix commit on the lane before the close).
export const parcelOwnerInputs = pgTable("parcel_owner_inputs", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	parcelId: integer("parcel_id").notNull(),
	inputKey: text("input_key").notNull(),
	valueNum: numeric("value_num", { precision: 12, scale:  2 }),
	valueWord: text("value_word"),
	source: text().default('user').notNull(),
	enteredAt: timestamp("entered_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	enteredBy: uuid("entered_by"),
	status: text().default('active').notNull(),
	revertedAt: timestamp("reverted_at", { withTimezone: true, mode: 'string' }),
	revertedBy: uuid("reverted_by"),
}, (table) => [
	index("idx_parcel_owner_inputs_entered_by").using("btree", table.enteredBy.asc().nullsLast().op("uuid_ops")).where(sql`(entered_by IS NOT NULL)`),
	index("idx_parcel_owner_inputs_history").using("btree", table.parcelId.asc().nullsLast().op("timestamptz_ops"), table.inputKey.asc().nullsLast().op("text_ops"), table.enteredAt.desc().nullsFirst().op("text_ops")),
	uniqueIndex("uq_parcel_owner_inputs_active").using("btree", table.parcelId.asc().nullsLast().op("int4_ops"), table.inputKey.asc().nullsLast().op("int4_ops")).where(sql`(status = 'active'::text)`),
	foreignKey({
			columns: [table.enteredBy],
			foreignColumns: [users.id],
			name: "parcel_owner_inputs_entered_by_fkey"
		}).onDelete("set null"),
	foreignKey({
			columns: [table.parcelId],
			foreignColumns: [parcels.id],
			name: "parcel_owner_inputs_parcel_id_fkey"
		}),
	foreignKey({
			columns: [table.revertedBy],
			foreignColumns: [users.id],
			name: "parcel_owner_inputs_reverted_by_fkey"
		}).onDelete("set null"),
	check("chk_parcel_owner_inputs_basement", sql`(input_key <> 'basement'::text) OR ((value_word IS NOT NULL) AND (value_word = ANY (ARRAY['none'::text, 'unfinished'::text, 'finished'::text])) AND (value_num IS NULL))`),
	check("chk_parcel_owner_inputs_empty_lot", sql`(input_key <> 'empty_lot'::text) OR ((value_word IS NOT NULL) AND (value_word = ANY (ARRAY['yes'::text, 'no'::text])) AND (value_num IS NULL))`),
	check("chk_parcel_owner_inputs_footprint_m2", sql`(input_key <> 'footprint_m2'::text) OR ((value_num IS NOT NULL) AND (value_num > (0)::numeric) AND (value_word IS NULL))`),
	check("chk_parcel_owner_inputs_key", sql`input_key = ANY (ARRAY['footprint_m2'::text, 'storeys'::text, 'basement'::text, 'empty_lot'::text, 'lawfully_existing_status'::text])`),
	check("chk_parcel_owner_inputs_lawfully_existing_status", sql`(input_key <> 'lawfully_existing_status'::text) OR ((value_word IS NOT NULL) AND (value_word = ANY (ARRAY['yes'::text, 'no'::text])) AND (value_num IS NULL))`),
	check("chk_parcel_owner_inputs_reverted", sql`(status = 'reverted'::text) = (reverted_at IS NOT NULL)`),
	check("chk_parcel_owner_inputs_source", sql`source = 'user'::text`),
	check("chk_parcel_owner_inputs_status", sql`status = ANY (ARRAY['active'::text, 'reverted'::text])`),
	check("chk_parcel_owner_inputs_storeys", sql`(input_key <> 'storeys'::text) OR ((value_num IS NOT NULL) AND (value_num > (0)::numeric) AND ((value_num * (2)::numeric) = trunc((value_num * (2)::numeric))) AND (value_word IS NULL))`),
]);

export const parcelsCohortBak20261019T1212Z = pgTable("parcels_cohort_bak_20261019t1212z", {
	id: integer().primaryKey().notNull(),
	ravineDatasetVersionWhenEnriched: text("ravine_dataset_version_when_enriched"),
});

export const parcelsCohortBak20261019T1213Z = pgTable("parcels_cohort_bak_20261019t1213z", {
	id: integer().primaryKey().notNull(),
	heritageDatasetVersionWhenEnriched: text("heritage_dataset_version_when_enriched"),
});

export const parcelsCohortBak20261019T1214Z = pgTable("parcels_cohort_bak_20261019t1214z", {
	id: integer().primaryKey().notNull(),
	costFbTotal: numeric("cost_fb_total", { precision: 12, scale:  2 }),
});

export const zoningHeightOverlay = pgTable("zoning_height_overlay", {
	id: serial().primaryKey().notNull(),
	sourceId: integer("source_id").notNull(),
	htStories: integer("ht_stories"),
	htString: text("ht_string"),
	heightMaxM: numeric("height_max_m", { precision: 8, scale:  2 }),
	geometry: jsonb().notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
	sourceDatasetVersion: timestamp("source_dataset_version", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_zoning_height_overlay_geom").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("zoning_height_overlay_source_id_key").on(table.sourceId),
	check("zoning_height_overlay_height_max_m_check", sql`height_max_m >= (0)::numeric`),
	check("zoning_height_overlay_ht_stories_check", sql`ht_stories >= 0`),
]);

export const wsibIsgtaBak20261001 = pgTable("_wsib_isgta_bak_20261001", {
	legalNameNormalized: varchar("legal_name_normalized", { length: 500 }),
	mailingAddress: varchar("mailing_address", { length: 500 }),
	isGta: boolean("is_gta"),
});

export const zoningParkingZoneOverlay = pgTable("zoning_parking_zone_overlay", {
	id: serial().primaryKey().notNull(),
	sourceId: integer("source_id").notNull(),
	objectid: integer(),
	znParkzone: text("zn_parkzone"),
	geometry: jsonb().notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
	sourceDatasetVersion: timestamp("source_dataset_version", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_zoning_parking_zone_overlay_geom").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("zoning_parking_zone_overlay_source_id_key").on(table.sourceId),
]);

export const zoningRoomingHouseOverlay = pgTable("zoning_rooming_house_overlay", {
	id: serial().primaryKey().notNull(),
	sourceId: integer("source_id").notNull(),
	rmhArea: text("rmh_area"),
	rmgHsNo: integer("rmg_hs_no"),
	rmgString: text("rmg_string"),
	chapter15025Ref: text("chapter_150_25_ref"),
	geometry: jsonb().notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
	sourceDatasetVersion: timestamp("source_dataset_version", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_zoning_rooming_house_overlay_geom").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("zoning_rooming_house_overlay_source_id_key").on(table.sourceId),
]);

export const coaWardBak20261022 = pgTable("coa_ward_bak_20261022", {
	applicationNumber: varchar("application_number", { length: 50 }),
	ward: varchar({ length: 10 }),
	dataHash: varchar("data_hash", { length: 64 }),
});

export const neighbourhoods = pgTable("neighbourhoods", {
	id: serial().primaryKey().notNull(),
	neighbourhoodId: integer("neighbourhood_id").notNull(),
	name: varchar({ length: 100 }).notNull(),
	geometry: jsonb(),
	avgHouseholdIncome: integer("avg_household_income"),
	medianHouseholdIncome: integer("median_household_income"),
	avgIndividualIncome: integer("avg_individual_income"),
	lowIncomePct: numeric("low_income_pct", { precision: 5, scale:  2 }),
	tenureOwnerPct: numeric("tenure_owner_pct", { precision: 5, scale:  2 }),
	tenureRenterPct: numeric("tenure_renter_pct", { precision: 5, scale:  2 }),
	periodOfConstruction: varchar("period_of_construction", { length: 50 }),
	couplesPct: numeric("couples_pct", { precision: 5, scale:  2 }),
	loneParentPct: numeric("lone_parent_pct", { precision: 5, scale:  2 }),
	marriedPct: numeric("married_pct", { precision: 5, scale:  2 }),
	universityDegreePct: numeric("university_degree_pct", { precision: 5, scale:  2 }),
	immigrantPct: numeric("immigrant_pct", { precision: 5, scale:  2 }),
	visibleMinorityPct: numeric("visible_minority_pct", { precision: 5, scale:  2 }),
	englishKnowledgePct: numeric("english_knowledge_pct", { precision: 5, scale:  2 }),
	topMotherTongue: varchar("top_mother_tongue", { length: 50 }),
	censusYear: integer("census_year").default(2021),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	geom: geometry({ type: "geometry", srid: 4326 }),
}, (table) => [
	index("idx_neighbourhoods_geom_gist").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	index("idx_neighbourhoods_nid").using("btree", table.neighbourhoodId.asc().nullsLast().op("int4_ops")),
	unique("neighbourhoods_neighbourhood_id_key").on(table.neighbourhoodId),
]);

export const zoningQueenstwEatOverlay = pgTable("zoning_queenstw_eat_overlay", {
	id: serial().primaryKey().notNull(),
	sourceId: integer("source_id").notNull(),
	objectid: integer(),
	znString: text("zn_string"),
	ch600AreaType: integer("ch600_area_type"),
	bylawSectionLink: text("bylaw_section_link"),
	geometry: jsonb().notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
	sourceDatasetVersion: timestamp("source_dataset_version", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_zoning_queenstw_eat_overlay_geom").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("zoning_queenstw_eat_overlay_source_id_key").on(table.sourceId),
]);

export const coaApplicationsCohortBak20261022T1120Z = pgTable("coa_applications_cohort_bak_20261022t1120z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
});

export const coaApplicationsCohortBak20261022T1121Z = pgTable("coa_applications_cohort_bak_20261022t1121z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
	status: varchar({ length: 50 }),
});

export const parcelsCentrelineBak20261002T1848Z = pgTable("parcels_centreline_bak_20261002t1848z", {
	id: integer().primaryKey().notNull(),
	isCornerLot: boolean("is_corner_lot"),
	isThroughLot: boolean("is_through_lot"),
	primaryFrontageStreetName: text("primary_frontage_street_name"),
	abutsLaneway: boolean("abuts_laneway"),
	centrelineDatasetVersionWhenEnriched: text("centreline_dataset_version_when_enriched"),
});

export const parcelsCentrelineBak20261002T1854Z = pgTable("parcels_centreline_bak_20261002t1854z", {
	id: integer().primaryKey().notNull(),
	isCornerLot: boolean("is_corner_lot"),
	isThroughLot: boolean("is_through_lot"),
	primaryFrontageStreetName: text("primary_frontage_street_name"),
	abutsLaneway: boolean("abuts_laneway"),
	centrelineDatasetVersionWhenEnriched: text("centreline_dataset_version_when_enriched"),
});

export const addressPointsCohortBak20261019T1215Z = pgTable("address_points_cohort_bak_20261019t1215z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const coaApplications = pgTable("coa_applications", {
	id: serial().primaryKey().notNull(),
	applicationNumber: varchar("application_number", { length: 50 }),
	address: varchar({ length: 500 }),
	streetNum: varchar("street_num", { length: 20 }),
	streetName: varchar("street_name", { length: 200 }),
	ward: varchar({ length: 10 }),
	status: varchar({ length: 50 }),
	decision: varchar({ length: 50 }),
	decisionDate: date("decision_date"),
	hearingDate: date("hearing_date"),
	description: text(),
	applicant: varchar({ length: 500 }),
	linkedPermitNum: varchar("linked_permit_num", { length: 30 }),
	linkedConfidence: numeric("linked_confidence", { precision: 3, scale:  2 }),
	dataHash: varchar("data_hash", { length: 64 }),
	firstSeenAt: timestamp("first_seen_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	lastSeenAt: timestamp("last_seen_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	subType: text("sub_type"),
	streetNameNormalized: varchar("street_name_normalized"),
	lifecyclePhase: varchar("lifecycle_phase", { length: 10 }).default(sql`NULL`),
	lifecycleClassifiedAt: timestamp("lifecycle_classified_at", { withTimezone: true, mode: 'string' }),
	lifecycleStalled: boolean("lifecycle_stalled").default(false).notNull(),
	leadId: text("lead_id"),
	coaTypeClass: varchar("coa_type_class", { length: 30 }),
	projectType: varchar("project_type", { length: 50 }),
	scopeTags: text("scope_tags").array(),
	scopeClassifiedAt: timestamp("scope_classified_at", { withTimezone: true, mode: 'string' }),
	scopeSource: varchar("scope_source", { length: 30 }),
	structureType: varchar("structure_type", { length: 30 }),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	neighbourhoodId: bigint("neighbourhood_id", { mode: "number" }),
	latitude: numeric({ precision: 10, scale:  7 }),
	longitude: numeric({ precision: 10, scale:  7 }),
	modeledGfaSqm: numeric("modeled_gfa_sqm"),
	estimatedCost: numeric("estimated_cost"),
	costSource: varchar("cost_source", { length: 30 }),
	costClassifiedAt: timestamp("cost_classified_at", { withTimezone: true, mode: 'string' }),
	lifecycleSeq: integer("lifecycle_seq"),
	lifecycleGroup: varchar("lifecycle_group", { length: 10 }),
	lifecycleBlock: varchar("lifecycle_block", { length: 10 }),
	lifecycleStage: varchar("lifecycle_stage", { length: 5 }),
	bidValue: numeric("bid_value", { precision: 3, scale:  2 }),
	parcelLinkedAt: timestamp("parcel_linked_at", { withTimezone: true, mode: 'string' }),
	tradeClassifiedAt: timestamp("trade_classified_at", { withTimezone: true, mode: 'string' }),
	matchedStatus: text("matched_status"),
	matchedRule: smallint("matched_rule"),
	unmappedStatus: boolean("unmapped_status").default(false).notNull(),
	unmappedDecision: boolean("unmapped_decision").default(false).notNull(),
	zoningClass: text("zoning_class"),
	bylawMaxCoveragePct: numeric("bylaw_max_coverage_pct", { precision: 5, scale:  2 }),
	bylawMaxFsi: numeric("bylaw_max_fsi", { precision: 6, scale:  3 }),
	bylawMaxHeightM: numeric("bylaw_max_height_m", { precision: 8, scale:  2 }),
	exceptionNumber: integer("exception_number"),
	varianceContext: jsonb("variance_context"),
	zoningParcelCount: integer("zoning_parcel_count"),
	zoningDominantParcelId: integer("zoning_dominant_parcel_id"),
	zoningDominantParcelMethod: text("zoning_dominant_parcel_method"),
	zoningEnrichedAt: timestamp("zoning_enriched_at", { withTimezone: true, mode: 'string' }),
	isInRavineProtectionArea: boolean("is_in_ravine_protection_area").default(false).notNull(),
	ravineDistanceM: doublePrecision("ravine_distance_m"),
	isHeritageDesignated: boolean("is_heritage_designated").default(false).notNull(),
	heritageDesignationType: text("heritage_designation_type"),
	heritageDesignationDate: date("heritage_designation_date"),
	isCornerLot: boolean("is_corner_lot").default(false).notNull(),
	isThroughLot: boolean("is_through_lot").default(false).notNull(),
	primaryFrontageStreetName: text("primary_frontage_street_name"),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
	frontageM: numeric("frontage_m", { precision: 8, scale:  2 }),
	depthM: numeric("depth_m", { precision: 8, scale:  2 }),
	lotSizeConfidence: text("lot_size_confidence"),
	lotSizeBasis: text("lot_size_basis"),
	maxBuildSetbackBasis: text("max_build_setback_basis"),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
	maxBuildWidthM: numeric("max_build_width_m", { precision: 8, scale:  2 }),
	maxBuildLengthM: numeric("max_build_length_m", { precision: 8, scale:  2 }),
	maxBuildHeightM: numeric("max_build_height_m", { precision: 8, scale:  2 }),
	maxBuildStories: integer("max_build_stories"),
	maxBuildBasis: text("max_build_basis"),
	maxBuildableGfaSqm: numeric("max_buildable_gfa_sqm", { precision: 12, scale:  2 }),
	maxBuildableGfaBasis: text("max_buildable_gfa_basis"),
	maxBuildConfidence: text("max_build_confidence"),
	maxGardenSuiteGfaSqm: numeric("max_garden_suite_gfa_sqm", { precision: 8, scale:  2 }),
	gardenSuiteFits: boolean("garden_suite_fits").default(false).notNull(),
	envelopeConstrained: boolean("envelope_constrained").default(false).notNull(),
	envelopeConstraintReason: text("envelope_constraint_reason"),
	imageryRoofFootprintSqm: numeric("imagery_roof_footprint_sqm", { precision: 12, scale:  2 }),
	existingStories: integer("existing_stories"),
	existingHeightM: numeric("existing_height_m", { precision: 8, scale:  2 }),
	imageryRoofGfaSqm: numeric("imagery_roof_gfa_sqm", { precision: 12, scale:  2 }),
	existingWidthM: numeric("existing_width_m", { precision: 8, scale:  2 }),
	existingLengthM: numeric("existing_length_m", { precision: 8, scale:  2 }),
	existingStructureConfidence: text("existing_structure_confidence"),
	existingOtherStructuresCount: integer("existing_other_structures_count"),
	existingOtherStructuresSqm: numeric("existing_other_structures_sqm", { precision: 12, scale:  2 }),
	existingGreenspaceSqm: numeric("existing_greenspace_sqm", { precision: 12, scale:  2 }),
	maxNewbuildCoaGfaSqm: numeric("max_newbuild_coa_gfa_sqm", { precision: 12, scale:  2 }),
	curBasementGfaSqm: numeric("cur_basement_gfa_sqm", { precision: 12, scale:  2 }),
	curStoreyGfaSqm: numeric("cur_storey_gfa_sqm", { precision: 12, scale:  2 }),
	curInteriorRenoGfaSqm: numeric("cur_interior_reno_gfa_sqm", { precision: 12, scale:  2 }),
	curEstKitchenGfaSqm: numeric("cur_est_kitchen_gfa_sqm", { precision: 12, scale:  2 }),
	curEstBathGfaSqm: numeric("cur_est_bath_gfa_sqm", { precision: 12, scale:  2 }),
	maxBuildStoriesBasis: text("max_build_stories_basis"),
	abutsLaneway: boolean("abuts_laneway").default(false).notNull(),
	maxGarageGfaSqm: numeric("max_garage_gfa_sqm", { precision: 12, scale:  2 }),
	garageCapacityCars: integer("garage_capacity_cars"),
	garageConstraintReason: text("garage_constraint_reason"),
	garagePermission: text("garage_permission"),
	maxLanewaySuiteGfaSqm: numeric("max_laneway_suite_gfa_sqm", { precision: 12, scale:  2 }),
	maxRearSuiteGfaSqm: numeric("max_rear_suite_gfa_sqm", { precision: 12, scale:  2 }),
	rearSuiteType: text("rear_suite_type"),
	rearSuitePermission: text("rear_suite_permission"),
	curFloorGfaSqm: numeric("cur_floor_gfa_sqm", { precision: 12, scale:  2 }),
	curPot2StoryGfaSqm: numeric("cur_pot_2story_gfa_sqm", { precision: 12, scale:  2 }),
	curPot3StoryGfaSqm: numeric("cur_pot_3story_gfa_sqm", { precision: 12, scale:  2 }),
	curGfaRangeBasis: text("cur_gfa_range_basis"),
	existingDataQualityFlag: text("existing_data_quality_flag"),
	maxBuildStoriesAggressive: integer("max_build_stories_aggressive"),
	marketExceedsBylaw: boolean("market_exceeds_bylaw").default(false).notNull(),
	neighbourhoodCostPremium: numeric("neighbourhood_cost_premium", { precision: 4, scale:  2 }),
	optAorStoreys: integer("opt_aor_storeys"),
	optAorGfaSqm: numeric("opt_aor_gfa_sqm"),
	optAorUnits: integer("opt_aor_units"),
	optCoaStoreys: integer("opt_coa_storeys"),
	optCoaGfaSqm: numeric("opt_coa_gfa_sqm"),
	optSuiteType: text("opt_suite_type"),
	optSuiteFitsFull: boolean("opt_suite_fits_full"),
	optBindingConstraint: text("opt_binding_constraint"),
	optConfigConfidence: text("opt_config_confidence"),
	compCount: integer("comp_count"),
	compDominantBuild: text("comp_dominant_build"),
	compBuildRatioP50: numeric("comp_build_ratio_p50"),
	compFsiP50: numeric("comp_fsi_p50"),
	costFbTotal: numeric("cost_fb_total", { precision: 12, scale:  2 }),
	costCoaTotal: numeric("cost_coa_total", { precision: 12, scale:  2 }),
	costSolarTotal: numeric("cost_solar_total", { precision: 12, scale:  2 }),
	costGardenSuiteTotal: numeric("cost_garden_suite_total", { precision: 12, scale:  2 }),
	costLanewaySuiteTotal: numeric("cost_laneway_suite_total", { precision: 12, scale:  2 }),
	costGarageTotal: numeric("cost_garage_total", { precision: 12, scale:  2 }),
	costGutTotal: numeric("cost_gut_total", { precision: 12, scale:  2 }),
	costAdditionTotal: numeric("cost_addition_total", { precision: 12, scale:  2 }),
	costKitchenPerSqm: numeric("cost_kitchen_per_sqm", { precision: 10, scale:  2 }),
	costBathPerSqm: numeric("cost_bath_per_sqm", { precision: 10, scale:  2 }),
	costBasementPerSqm: numeric("cost_basement_per_sqm", { precision: 10, scale:  2 }),
	costBasementUnderpinPerSqm: numeric("cost_basement_underpin_per_sqm", { precision: 10, scale:  2 }),
	maxBuildFsi: numeric("max_build_fsi", { precision: 6, scale:  3 }),
	coaFsi: numeric("coa_fsi", { precision: 6, scale:  3 }),
	realizedFsiP90: numeric("realized_fsi_p90", { precision: 6, scale:  3 }),
	zoningDesignation: text("zoning_designation"),
}, (table) => [
	index("idx_coa_applications_address").using("btree", table.address.asc().nullsLast().op("text_ops")),
	index("idx_coa_applications_address_trgm").using("gin", table.address.asc().nullsLast().op("gin_trgm_ops")),
	index("idx_coa_applications_lifecycle_seq").using("btree", table.lifecycleSeq.asc().nullsLast().op("int4_ops")).where(sql`(lifecycle_seq IS NOT NULL)`),
	index("idx_coa_applications_linked_permit").using("btree", table.linkedPermitNum.asc().nullsLast().op("text_ops")),
	index("idx_coa_applications_ward").using("btree", table.ward.asc().nullsLast().op("text_ops")),
	index("idx_coa_coa_type_class").using("btree", table.coaTypeClass.asc().nullsLast().op("text_ops")).where(sql`(coa_type_class IS NOT NULL)`),
	index("idx_coa_cost_classified_at").using("btree", table.costClassifiedAt.asc().nullsLast().op("timestamptz_ops")).where(sql`(cost_classified_at IS NOT NULL)`),
	index("idx_coa_decision_date").using("btree", table.decisionDate.desc().nullsFirst().op("date_ops")),
	index("idx_coa_hearing_date").using("btree", table.hearingDate.asc().nullsLast().op("date_ops")),
	index("idx_coa_lead_id").using("btree", table.leadId.asc().nullsLast().op("text_ops")),
	index("idx_coa_lifecycle_dirty").using("btree", table.id.asc().nullsLast().op("int4_ops")).where(sql`(lifecycle_classified_at IS NULL)`),
	index("idx_coa_lifecycle_phase").using("btree", table.lifecyclePhase.asc().nullsLast().op("text_ops")).where(sql`(lifecycle_phase IS NOT NULL)`),
	index("idx_coa_lifecycle_seq").using("btree", table.lifecycleSeq.asc().nullsLast().op("int4_ops")).where(sql`(lifecycle_seq IS NOT NULL)`),
	index("idx_coa_neighbourhood").using("btree", table.neighbourhoodId.asc().nullsLast().op("int8_ops")).where(sql`(neighbourhood_id IS NOT NULL)`),
	index("idx_coa_parcel_linked_at").using("btree", table.parcelLinkedAt.asc().nullsLast().op("timestamptz_ops")).where(sql`(parcel_linked_at IS NOT NULL)`),
	index("idx_coa_scope_classified_at").using("btree", table.scopeClassifiedAt.asc().nullsLast().op("timestamptz_ops")).where(sql`(scope_classified_at IS NOT NULL)`),
	index("idx_coa_scope_tags").using("gin", table.scopeTags.asc().nullsLast().op("array_ops")),
	index("idx_coa_street_name_normalized").using("btree", table.streetNameNormalized.asc().nullsLast().op("text_ops")).where(sql`(street_name_normalized IS NOT NULL)`),
	index("idx_coa_trade_classified_at").using("btree", table.tradeClassifiedAt.asc().nullsLast().op("timestamptz_ops")).where(sql`(trade_classified_at IS NOT NULL)`),
	index("idx_coa_unmapped_decision").using("btree", table.unmappedDecision.asc().nullsLast().op("bool_ops")).where(sql`(unmapped_decision = true)`),
	index("idx_coa_unmapped_status").using("btree", table.unmappedStatus.asc().nullsLast().op("bool_ops")).where(sql`(unmapped_status = true)`),
	index("idx_coa_upcoming_leads").using("btree", table.decisionDate.desc().nullsFirst().op("date_ops")).where(sql`(((decision)::text = ANY (ARRAY[('Approved'::character varying)::text, ('Approved with Conditions'::character varying)::text])) AND (linked_permit_num IS NULL))`),
	unique("coa_applications_application_number_key").on(table.applicationNumber),
	check("chk_coa_bid_value_range", sql`(bid_value IS NULL) OR ((bid_value >= (0)::numeric) AND (bid_value <= (1)::numeric))`),
	check("chk_coa_lead_id_format", sql`(lead_id IS NULL) OR (lead_id ~ '^coa:.+$'::text)`),
	check("chk_coa_matched_rule_range", sql`(matched_rule IS NULL) OR ((matched_rule >= 0) AND (matched_rule <= 99))`),
	check("coa_applications_heritage_designation_type_check", sql`(heritage_designation_type IS NULL) OR (heritage_designation_type = ANY (ARRAY['part_iv_individual'::text, 'part_v_hcd'::text]))`),
	check("coa_zoning_dom_method_chk", sql`zoning_dominant_parcel_method = 'max_area'::text`),
]);

export const zoningLotCoverageOverlay = pgTable("zoning_lot_coverage_overlay", {
	id: serial().primaryKey().notNull(),
	sourceId: integer("source_id").notNull(),
	coverageMaxPctOverride: numeric("coverage_max_pct_override", { precision: 5, scale:  2 }),
	geometry: jsonb().notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
	sourceDatasetVersion: timestamp("source_dataset_version", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_zoning_lot_coverage_overlay_geom").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("zoning_lot_coverage_overlay_source_id_key").on(table.sourceId),
	check("zoning_lot_coverage_overlay_coverage_max_pct_override_check", sql`(coverage_max_pct_override >= (0)::numeric) AND (coverage_max_pct_override <= (100)::numeric)`),
]);

export const parcelsCohortBak20261019T1216Z = pgTable("parcels_cohort_bak_20261019t1216z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const wsibRegistryCohortBak20261019T1217Z = pgTable("wsib_registry_cohort_bak_20261019t1217z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const parcelsCentrelineBak20261003T1441Z = pgTable("parcels_centreline_bak_20261003t1441z", {
	id: integer().primaryKey().notNull(),
	isCornerLot: boolean("is_corner_lot"),
	isThroughLot: boolean("is_through_lot"),
	primaryFrontageStreetName: text("primary_frontage_street_name"),
	abutsLaneway: boolean("abuts_laneway"),
	centrelineDatasetVersionWhenEnriched: text("centreline_dataset_version_when_enriched"),
});

export const lifecycleStatusHistoryCohortBak20261022T1121Z = pgTable("lifecycle_status_history_cohort_bak_20261022t1121z", {
	dk: text(),
	nk: text(),
});

export const permitParcels = pgTable("permit_parcels", {
	id: serial().primaryKey().notNull(),
	permitNum: varchar("permit_num", { length: 30 }).notNull(),
	revisionNum: varchar("revision_num", { length: 10 }).notNull(),
	parcelId: integer("parcel_id").notNull(),
	matchType: varchar("match_type", { length: 30 }).notNull(),
	confidence: numeric({ precision: 3, scale:  2 }).notNull(),
	linkedAt: timestamp("linked_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_permit_parcels_parcel").using("btree", table.parcelId.asc().nullsLast().op("int4_ops")),
	index("idx_permit_parcels_permit").using("btree", table.permitNum.asc().nullsLast().op("text_ops"), table.revisionNum.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.permitNum, table.revisionNum],
			foreignColumns: [permits.permitNum, permits.revisionNum],
			name: "fk_permit_parcels_permits"
		}),
	foreignKey({
			columns: [table.parcelId],
			foreignColumns: [parcels.id],
			name: "permit_parcels_parcel_id_fkey"
		}),
	unique("permit_parcels_permit_num_revision_num_parcel_id_key").on(table.permitNum, table.revisionNum, table.parcelId),
]);

export const leadProducts = pgTable("lead_products", {
	id: serial().primaryKey().notNull(),
	leadId: text("lead_id").notNull(),
	productId: integer("product_id").notNull(),
	confidence: numeric({ precision: 3, scale:  2 }),
	classifiedAt: timestamp("classified_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_lead_products_lead").using("btree", table.leadId.asc().nullsLast().op("text_ops")),
	index("idx_lead_products_product").using("btree", table.productId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.productId],
			foreignColumns: [productGroups.id],
			name: "lead_products_product_id_fkey"
		}),
	unique("lead_products_lead_id_product_id_key").on(table.leadId, table.productId),
	check("lead_products_confidence_check", sql`(confidence IS NULL) OR ((confidence >= (0)::numeric) AND (confidence <= (1)::numeric))`),
	check("lead_products_lead_id_check", sql`lead_id ~ '^(permit|coa):.+$'::text`),
]);

export const wsibRegistryCohortBak20261019T1218Z = pgTable("wsib_registry_cohort_bak_20261019t1218z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const lifecycleStatusHistory = pgTable("lifecycle_status_history", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	leadId: text("lead_id").notNull(),
	fromStatus: varchar("from_status", { length: 60 }),
	toStatus: varchar("to_status", { length: 60 }).notNull(),
	fromSeq: integer("from_seq"),
	toSeq: integer("to_seq"),
	fromPhase: varchar("from_phase", { length: 20 }),
	toPhase: varchar("to_phase", { length: 20 }),
	decision: varchar({ length: 60 }),
	decisionDate: date("decision_date"),
	transitionedAt: timestamp("transitioned_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	detectedBy: varchar("detected_by", { length: 60 }).notNull(),
	permitType: varchar("permit_type", { length: 50 }),
	projectType: varchar("project_type", { length: 50 }),
	coaTypeClass: varchar("coa_type_class", { length: 30 }),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	neighbourhoodId: bigint("neighbourhood_id", { mode: "number" }),
	eventDate: date("event_date"),
}, (table) => [
	index("idx_lifecycle_status_history_decision").using("btree", table.decision.asc().nullsLast().op("text_ops")).where(sql`(decision IS NOT NULL)`),
	index("idx_lifecycle_status_history_lead").using("btree", table.leadId.asc().nullsLast().op("text_ops")),
	index("idx_lifecycle_status_history_seq").using("btree", table.fromSeq.asc().nullsLast().op("int4_ops"), table.toSeq.asc().nullsLast().op("int4_ops")).where(sql`(from_seq IS NOT NULL)`),
	index("idx_lifecycle_status_history_transitioned").using("btree", table.transitionedAt.asc().nullsLast().op("timestamptz_ops")),
	uniqueIndex("uniq_lifecycle_status_history_natural_key").using("btree", sql`lead_id`, sql`to_status`, sql`date_trunc('second'::text, (transitioned_at AT TIME ZONE 'UTC':`),
	check("lifecycle_status_history_classifier_event_date_null", sql`((detected_by)::text <> 'classify-lifecycle-phase.js'::text) OR (event_date IS NULL)`),
	check("lifecycle_status_history_detected_by_check", sql`(detected_by)::text = ANY (ARRAY[('load-permits.js'::character varying)::text, ('load-coa.js'::character varying)::text, ('classify-lifecycle-phase.js'::character varying)::text])`),
	check("lifecycle_status_history_lead_id_check", sql`lead_id ~ '^(permit|coa):.+$'::text`),
]);

export const wsibRegistryCohortBak20261009T2053Z = pgTable("wsib_registry_cohort_bak_20261009t2053z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const neighbourhoodStoreyNorms = pgTable("neighbourhood_storey_norms", {
	id: serial().primaryKey().notNull(),
	neighbourhoodId: integer("neighbourhood_id"),
	storeysP50: integer("storeys_p50"),
	storeysP90: integer("storeys_p90"),
	sampleCount: integer("sample_count").notNull(),
	lowSample: boolean("low_sample").default(false).notNull(),
	dataProvenance: text("data_provenance").default('market_realized_new_builds').notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	uniqueIndex("neighbourhood_storey_norms_citywide_singleton").using("btree", sql`((neighbourhood_id IS NULL))`).where(sql`(neighbourhood_id IS NULL)`),
	foreignKey({
			columns: [table.neighbourhoodId],
			foreignColumns: [neighbourhoods.id],
			name: "neighbourhood_storey_norms_neighbourhood_id_fkey"
		}),
	unique("neighbourhood_storey_norms_neighbourhood_id_key").on(table.neighbourhoodId),
]);

export const zoningBylawAreas = pgTable("zoning_bylaw_areas", {
	id: serial().primaryKey().notNull(),
	sourceId: integer("source_id").notNull(),
	genZone: integer("gen_zone"),
	znZone: text("zn_zone").notNull(),
	znString: text("zn_string").notNull(),
	znHolding: text("zn_holding"),
	holdingId: integer("holding_id"),
	frontageMinM: numeric("frontage_min_m", { precision: 8, scale:  2 }),
	areaMinSqm: integer("area_min_sqm"),
	unitsMax: integer("units_max"),
	densityMax: numeric("density_max", { precision: 10, scale:  2 }),
	coverageMaxPct: numeric("coverage_max_pct", { precision: 5, scale:  2 }),
	fsiMax: numeric("fsi_max", { precision: 6, scale:  3 }),
	pctCommercialMax: numeric("pct_commercial_max", { precision: 5, scale:  2 }),
	pctResidentialMax: numeric("pct_residential_max", { precision: 5, scale:  2 }),
	pctEmploymentMax: numeric("pct_employment_max", { precision: 5, scale:  2 }),
	pctOfficeMax: numeric("pct_office_max", { precision: 5, scale:  2 }),
	exceptionNumber: integer("exception_number"),
	exceptionText: text("exception_text"),
	bylawChapter: text("bylaw_chapter"),
	bylawSection: text("bylaw_section"),
	bylawExceptionRef: text("bylaw_exception_ref"),
	standardSetback: numeric("standard_setback", { precision: 8, scale:  2 }),
	zoneStatus: integer("zone_status"),
	areaUnits: numeric("area_units", { precision: 10, scale:  2 }),
	geometry: jsonb().notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
	sourceDatasetVersion: timestamp("source_dataset_version", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_zoning_bylaw_areas_bylaw_chapter").using("btree", table.bylawChapter.asc().nullsLast().op("text_ops")),
	index("idx_zoning_bylaw_areas_exception_number").using("btree", table.exceptionNumber.asc().nullsLast().op("int4_ops")).where(sql`(exception_number IS NOT NULL)`),
	index("idx_zoning_bylaw_areas_geom").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	index("idx_zoning_bylaw_areas_zn_zone").using("btree", table.znZone.asc().nullsLast().op("text_ops")),
	unique("zoning_bylaw_areas_source_id_key").on(table.sourceId),
	check("zoning_bylaw_areas_area_min_sqm_check", sql`area_min_sqm >= 0`),
	check("zoning_bylaw_areas_coverage_max_pct_check", sql`(coverage_max_pct >= (0)::numeric) AND (coverage_max_pct <= (100)::numeric)`),
	check("zoning_bylaw_areas_density_max_check", sql`density_max >= (0)::numeric`),
	check("zoning_bylaw_areas_frontage_min_m_check", sql`frontage_min_m >= (0)::numeric`),
	check("zoning_bylaw_areas_fsi_max_check", sql`fsi_max >= (0)::numeric`),
	check("zoning_bylaw_areas_pct_commercial_max_check", sql`(pct_commercial_max >= (0)::numeric) AND (pct_commercial_max <= (100)::numeric)`),
	check("zoning_bylaw_areas_pct_employment_max_check", sql`(pct_employment_max >= (0)::numeric) AND (pct_employment_max <= (100)::numeric)`),
	check("zoning_bylaw_areas_pct_office_max_check", sql`(pct_office_max >= (0)::numeric) AND (pct_office_max <= (100)::numeric)`),
	check("zoning_bylaw_areas_pct_residential_max_check", sql`(pct_residential_max >= (0)::numeric) AND (pct_residential_max <= (100)::numeric)`),
	check("zoning_bylaw_areas_standard_setback_check", sql`standard_setback >= (0)::numeric`),
	check("zoning_bylaw_areas_units_max_check", sql`units_max >= 0`),
	check("zoning_bylaw_areas_zn_string_check", sql`char_length(zn_string) <= 50`),
	check("zoning_bylaw_areas_zn_zone_check", sql`char_length(zn_zone) <= 20`),
]);

export const addressPoints = pgTable("address_points", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }).notNull(),
	longitude: numeric({ precision: 10, scale:  7 }).notNull(),
	addressNumber: text("address_number"),
	linearNameFull: text("linear_name_full"),
	addressFull: text("address_full"),
	loNum: integer("lo_num"),
	hiNum: integer("hi_num"),
	maintStage: text("maint_stage"),
	addressStatus: text("address_status"),
	addressClassDesc: text("address_class_desc"),
	classFamilyDesc: text("class_family_desc"),
	placeName: text("place_name"),
	addrNumNormalized: text("addr_num_normalized"),
	linearNameNormalized: text("linear_name_normalized"),
	geom: geometry({ type: "point", srid: 4326 }),
	retiredAt: timestamp("retired_at", { withTimezone: true, mode: 'string' }),
	streetTypeNormalized: text("street_type_normalized"),
}, (table) => [
	index("idx_address_points_addr_num_normalized").using("btree", table.addrNumNormalized.asc().nullsLast().op("text_ops")).where(sql`(addr_num_normalized IS NOT NULL)`),
	index("idx_address_points_geom_gist").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")).where(sql`(geom IS NOT NULL)`),
	index("idx_address_points_linear_name_normalized").using("btree", table.linearNameNormalized.asc().nullsLast().op("text_ops")).where(sql`(linear_name_normalized IS NOT NULL)`),
]);

export const costEstimates = pgTable("cost_estimates", {
	permitNum: varchar("permit_num", { length: 30 }),
	revisionNum: varchar("revision_num", { length: 10 }),
	estimatedCost: numeric("estimated_cost", { precision: 15, scale:  2 }),
	costSource: varchar("cost_source", { length: 30 }).notNull(),
	costTier: varchar("cost_tier", { length: 20 }),
	costRangeLow: numeric("cost_range_low", { precision: 15, scale:  2 }),
	costRangeHigh: numeric("cost_range_high", { precision: 15, scale:  2 }),
	premiumFactor: numeric("premium_factor", { precision: 3, scale:  2 }),
	complexityScore: integer("complexity_score"),
	modelVersion: integer("model_version").default(1).notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	tradeContractValues: jsonb("trade_contract_values").default({}).notNull(),
	isGeometricOverride: boolean("is_geometric_override").default(false).notNull(),
	modeledGfaSqm: numeric("modeled_gfa_sqm"),
	effectiveAreaSqm: numeric("effective_area_sqm", { precision: 12, scale:  2 }),
	leadId: text("lead_id").primaryKey().notNull(),
}, (table) => [
	index("idx_cost_estimates_tier").using("btree", table.costTier.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.permitNum, table.revisionNum],
			foreignColumns: [permits.permitNum, permits.revisionNum],
			name: "cost_estimates_permit_num_revision_num_fkey"
		}).onDelete("cascade"),
	check("chk_cost_estimates_lead_id_format", sql`(lead_id IS NULL) OR (lead_id ~ '^(permit|coa):.+$'::text)`),
	check("cost_estimates_check", sql`(cost_range_low IS NULL) OR (cost_range_high IS NULL) OR (cost_range_low <= cost_range_high)`),
	check("cost_estimates_complexity_score_check", sql`(complexity_score >= 0) AND (complexity_score <= 100)`),
	check("cost_estimates_cost_source_check", sql`(cost_source)::text = ANY (ARRAY[('permit'::character varying)::text, ('model'::character varying)::text, ('none'::character varying)::text, ('geometric'::character varying)::text, ('archetype_declared_area'::character varying)::text, ('archetype_parcel'::character varying)::text, ('archetype_rate'::character varying)::text])`),
	check("cost_estimates_cost_tier_check", sql`(cost_tier)::text = ANY (ARRAY[('small'::character varying)::text, ('medium'::character varying)::text, ('large'::character varying)::text, ('major'::character varying)::text, ('mega'::character varying)::text])`),
	check("cost_estimates_premium_factor_check", sql`(premium_factor IS NULL) OR (premium_factor >= 1.0)`),
]);

export const parcelsCohortBak20261019T1219Z = pgTable("parcels_cohort_bak_20261019t1219z", {
	id: integer().primaryKey().notNull(),
	isCornerLot: boolean("is_corner_lot"),
});

export const bylawResolutionTexts = pgTable("bylaw_resolution_texts", {
	textKey: integer("text_key").primaryKey().notNull(),
	text: text().notNull(),
	chainRunId: text("chain_run_id"),
	resolvedAt: timestamp("resolved_at", { withTimezone: true, mode: 'string' }).notNull(),
});

export const bylawResolutionUnits = pgTable("bylaw_resolution_units", {
	unitKey: integer("unit_key").primaryKey().notNull(),
	unitId: text("unit_id").notNull(),
	regulationId: text("regulation_id").notNull(),
	layer: text().notNull(),
	chainRunId: text("chain_run_id"),
	resolvedAt: timestamp("resolved_at", { withTimezone: true, mode: 'string' }).notNull(),
}, (table) => [
	unique("bylaw_resolution_units_unit_id_key").on(table.unitId),
	check("bylaw_resolution_units_layer_check", sql`layer = ANY (ARRAY['base'::text, 'overlay'::text, 'exception'::text, 'provincial'::text])`),
]);

// Migration 295 (Q-STOR a): the three lot stamps are bytea(32). drizzle-kit introspect has no pg bytea type (it emits a TODO and unknown(),
// which drizzle-orm/pg-core does not export), so the column type is this custom type; the view bylaw_resolution_lot_stamps reads them as hex.
const bytea = customType<{ data: Buffer }>({ dataType() { return 'bytea'; } });

export const bylawResolutionLots = pgTable("bylaw_resolution_lots", {
	parcelId: integer("parcel_id").primaryKey().notNull(),
	lotGate: text("lot_gate"),
	codes: smallint().array().notNull(),
	numbers: doublePrecision().array(),
	reasonIds: integer("reason_ids").array(),
	winnerIds: integer("winner_ids").array(),
	evidenceKinds: smallint("evidence_kinds").array(),
	evidenceRefIds: integer("evidence_ref_ids").array(),
	classResults: jsonb("class_results"),
	permitted: smallint().array().notNull(),
	permittedTextIds: integer("permitted_text_ids").array(),
	inputsDefaulted: integer("inputs_defaulted").default(0).notNull(),
	rowSha: bytea("row_sha").notNull(),
	tableVersion: bytea("table_version").notNull(),
	evaluatorVersion: bytea("evaluator_version").notNull(),
	chainRunId: text("chain_run_id"),
	resolvedAt: timestamp("resolved_at", { withTimezone: true, mode: 'string' }).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.parcelId],
			foreignColumns: [parcels.id],
			name: "bylaw_resolution_lots_parcel_id_fkey"
		}).onDelete("cascade"),
	check("bylaw_resolution_lots_array_width", sql`((numbers IS NULL) OR (cardinality(numbers) = 61)) AND ((reason_ids IS NULL) OR (cardinality(reason_ids) = 61)) AND ((winner_ids IS NULL) OR (cardinality(winner_ids) = 61)) AND ((evidence_kinds IS NULL) OR (cardinality(evidence_kinds) = 61)) AND ((evidence_ref_ids IS NULL) OR (cardinality(evidence_ref_ids) = 61))`),
	check("bylaw_resolution_lots_class_results_check", sql`jsonb_typeof(class_results) = 'object'::text`),
	check("bylaw_resolution_lots_codes_closed", sql`(cardinality(codes) = 61) AND (codes <@ ARRAY[(0)::smallint, (1)::smallint, (2)::smallint, (3)::smallint, (4)::smallint, (5)::smallint])`),
	check("bylaw_resolution_lots_evaluator_version_check", sql`octet_length(evaluator_version) = 32`),
	check("bylaw_resolution_lots_evidence_kinds_closed", sql`(evidence_kinds IS NULL) OR (array_remove(evidence_kinds, NULL::smallint) <@ ARRAY[(0)::smallint, (1)::smallint, (2)::smallint, (3)::smallint, (4)::smallint])`),
	check("bylaw_resolution_lots_gated_all_not_evaluated", sql`(lot_gate IS NULL) OR ((codes <@ ARRAY[(4)::smallint]) AND (winner_ids IS NULL))`),
	check("bylaw_resolution_lots_inputs_defaulted_check", sql`inputs_defaulted >= 0`),
	check("bylaw_resolution_lots_lot_gate_check", sql`lot_gate = ANY (ARRAY['no_569_2013_zone'::text, 'ambiguous_zone'::text, 'label_unparsed'::text, 'label_exception_mismatch'::text, 'exception_not_authored'::text, 'lot_metric_missing'::text])`),
	check("bylaw_resolution_lots_permitted_closed", sql`(cardinality(permitted) = 5) AND (permitted <@ ARRAY[(0)::smallint, (1)::smallint, (2)::smallint]) AND ((permitted_text_ids IS NULL) OR (cardinality(permitted_text_ids) = 5))`),
	check("bylaw_resolution_lots_row_sha_check", sql`octet_length(row_sha) = 32`),
	check("bylaw_resolution_lots_shared_option_slots", sql`(NOT (codes[1:54] @> ARRAY[(5)::smallint])) AND (codes[61] <> 5)`),
	check("bylaw_resolution_lots_table_version_check", sql`octet_length(table_version) = 32`),
]);

export const permitTrades = pgTable("permit_trades", {
	id: serial().primaryKey().notNull(),
	permitNum: varchar("permit_num", { length: 30 }).notNull(),
	revisionNum: varchar("revision_num", { length: 10 }).notNull(),
	tradeId: integer("trade_id").notNull(),
	tier: integer(),
	confidence: numeric({ precision: 3, scale:  2 }),
	isActive: boolean("is_active").default(true).notNull(),
	phase: varchar({ length: 20 }),
	leadScore: integer("lead_score").default(0).notNull(),
	classifiedAt: timestamp("classified_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	attachmentBasis: text("attachment_basis"),
}, (table) => [
	index("idx_permit_trades_active").using("btree", table.isActive.asc().nullsLast().op("bool_ops")),
	index("idx_permit_trades_lead_score").using("btree", table.leadScore.desc().nullsFirst().op("int4_ops")),
	index("idx_permit_trades_permit").using("btree", table.permitNum.asc().nullsLast().op("text_ops"), table.revisionNum.asc().nullsLast().op("text_ops")),
	index("idx_permit_trades_trade").using("btree", table.tradeId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.permitNum, table.revisionNum],
			foreignColumns: [permits.permitNum, permits.revisionNum],
			name: "fk_permit_trades_permits"
		}),
	foreignKey({
			columns: [table.tradeId],
			foreignColumns: [trades.id],
			name: "permit_trades_trade_id_fkey"
		}),
	unique("permit_trades_permit_num_revision_num_trade_id_key").on(table.permitNum, table.revisionNum, table.tradeId),
	check("permit_trades_attachment_basis_check", sql`(attachment_basis IS NULL) OR (attachment_basis = ANY (ARRAY['evidence'::text, 'inference'::text]))`),
]);

export const wsibRegistryCohortBak20261009T0158Z = pgTable("wsib_registry_cohort_bak_20261009t0158z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const wsibRegistryCohortBak20261009T0202Z = pgTable("wsib_registry_cohort_bak_20261009t0202z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const wsibRegistryCohortBak20261002T2316Z = pgTable("wsib_registry_cohort_bak_20261002t2316z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const wsibRegistryCohortBak20261014T1546Z = pgTable("wsib_registry_cohort_bak_20261014t1546z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const backupNullLot20261001 = pgTable("_backup_null_lot_20261001", {
	parcelId: varchar("parcel_id", { length: 20 }),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
	lotSizeSqft: numeric("lot_size_sqft", { precision: 12, scale:  2 }),
	lotSizeSource: text("lot_size_source"),
	backedUpAt: timestamp("backed_up_at", { withTimezone: true, mode: 'string' }),
});

export const addressPointsCohortBak20261009T0358Z = pgTable("address_points_cohort_bak_20261009t0358z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const wsibRegistryCohortBak20261005T1819Z = pgTable("wsib_registry_cohort_bak_20261005t1819z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const wsibRegistryCohortBak20261002T2315Z = pgTable("wsib_registry_cohort_bak_20261002t2315z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const wsibRegistryCohortBak20261013T2240Z = pgTable("wsib_registry_cohort_bak_20261013t2240z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const wsibRegistryCohortBak20261014T1545Z = pgTable("wsib_registry_cohort_bak_20261014t1545z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const tradeSuppliers = pgTable("trade_suppliers", {
	id: serial().primaryKey().notNull(),
	tradeSlug: varchar("trade_slug", { length: 64 }).notNull(),
	name: text().notNull(),
	displayOrder: integer("display_order").default(0).notNull(),
	active: boolean().default(true).notNull(),
}, (table) => [
	index("idx_trade_suppliers_slug").using("btree", table.tradeSlug.asc().nullsLast().op("text_ops")).where(sql`(active = true)`),
]);

export const neighbourhoodBuildNorms = pgTable("neighbourhood_build_norms", {
	id: serial().primaryKey().notNull(),
	neighbourhoodId: integer("neighbourhood_id"),
	windowStart: date("window_start"),
	windowEnd: date("window_end"),
	newBuilds5Yr: integer("new_builds_5yr").default(0).notNull(),
	additions5Yr: integer("additions_5yr").default(0).notNull(),
	renos5Yr: integer("renos_5yr").default(0).notNull(),
	suites5Yr: integer("suites_5yr").default(0).notNull(),
	demos5Yr: integer("demos_5yr").default(0).notNull(),
	realizedFsiP50: numeric("realized_fsi_p50"),
	realizedFsiP90: numeric("realized_fsi_p90"),
	realizedCoverageP50: numeric("realized_coverage_p50"),
	realizedCoverageP90: numeric("realized_coverage_p90"),
	buildRatioP50: numeric("build_ratio_p50"),
	existingBuildRatioP25: numeric("existing_build_ratio_p25"),
	existingBuildRatioP50: numeric("existing_build_ratio_p50"),
	renoKitchenPct: numeric("reno_kitchen_pct"),
	renoBathPct: numeric("reno_bath_pct"),
	storeysP50: integer("storeys_p50"),
	storeysP90: integer("storeys_p90"),
	coaApproved: integer("coa_approved").default(0).notNull(),
	coaRefused: integer("coa_refused").default(0).notNull(),
	coaTotal: integer("coa_total").default(0).notNull(),
	coaApprovalRate: numeric("coa_approval_rate"),
	renoMix: jsonb("reno_mix"),
	sampleN: integer("sample_n").default(0).notNull(),
	lowSample: boolean("low_sample").default(false).notNull(),
	dataProvenance: text("data_provenance").default('market_realized_5yr').notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }),
	structureFamily: text("structure_family").default('all').notNull(),
}, (table) => [
	uniqueIndex("neighbourhood_build_norms_citywide_singleton").using("btree", table.structureFamily.asc().nullsLast().op("text_ops")).where(sql`(neighbourhood_id IS NULL)`),
	foreignKey({
			columns: [table.neighbourhoodId],
			foreignColumns: [neighbourhoods.id],
			name: "neighbourhood_build_norms_neighbourhood_id_fkey"
		}).onDelete("cascade"),
	unique("neighbourhood_build_norms_nbhd_family_key").on(table.neighbourhoodId, table.structureFamily),
]);

export const productGroups = pgTable("product_groups", {
	id: serial().primaryKey().notNull(),
	slug: varchar({ length: 50 }).notNull(),
	name: varchar({ length: 100 }).notNull(),
	sortOrder: integer("sort_order").default(0).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	type: text().default('material').notNull(),
}, (table) => [
	uniqueIndex("idx_product_groups_slug").using("btree", table.slug.asc().nullsLast().op("text_ops")),
	unique("product_groups_slug_key").on(table.slug),
	check("product_groups_type_check", sql`type = ANY (ARRAY['material'::text, 'rental'::text, 'service'::text])`),
]);

export const heritageDistricts = pgTable("heritage_districts", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	sourceId: bigint("source_id", { mode: "number" }).notNull(),
	name: text().notNull(),
	hcdType: text("hcd_type").notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
	designatedDate: date("designated_date"),
	bylawNo: text("bylaw_no"),
	wards: text(),
	sourceDatasetVersion: text("source_dataset_version").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_heritage_districts_geom_gist").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("heritage_districts_source_id_key").on(table.sourceId),
	check("heritage_districts_hcd_type_check", sql`hcd_type = 'designated_district'::text`),
]);

export const dataQualitySnapshots = pgTable("data_quality_snapshots", {
	id: serial().primaryKey().notNull(),
	snapshotDate: date("snapshot_date").default(sql`CURRENT_DATE`).notNull(),
	totalPermits: integer("total_permits").notNull(),
	activePermits: integer("active_permits").notNull(),
	permitsWithTrades: integer("permits_with_trades").notNull(),
	tradeMatchesTotal: integer("trade_matches_total").notNull(),
	tradeAvgConfidence: numeric("trade_avg_confidence", { precision: 4, scale:  3 }),
	tradeTier1Count: integer("trade_tier1_count").notNull(),
	tradeTier2Count: integer("trade_tier2_count").notNull(),
	tradeTier3Count: integer("trade_tier3_count").notNull(),
	permitsWithBuilder: integer("permits_with_builder").notNull(),
	buildersTotal: integer("builders_total").notNull(),
	buildersEnriched: integer("builders_enriched").notNull(),
	buildersWithPhone: integer("builders_with_phone").notNull(),
	buildersWithEmail: integer("builders_with_email").notNull(),
	buildersWithWebsite: integer("builders_with_website").notNull(),
	buildersWithGoogle: integer("builders_with_google").notNull(),
	buildersWithWsib: integer("builders_with_wsib").notNull(),
	permitsWithParcel: integer("permits_with_parcel").notNull(),
	parcelExactMatches: integer("parcel_exact_matches").notNull(),
	parcelNameMatches: integer("parcel_name_matches").notNull(),
	parcelAvgConfidence: numeric("parcel_avg_confidence", { precision: 4, scale:  3 }),
	permitsWithNeighbourhood: integer("permits_with_neighbourhood").notNull(),
	permitsGeocoded: integer("permits_geocoded").notNull(),
	coaTotal: integer("coa_total").notNull(),
	coaLinked: integer("coa_linked").notNull(),
	coaAvgConfidence: numeric("coa_avg_confidence", { precision: 4, scale:  3 }),
	coaHighConfidence: integer("coa_high_confidence").notNull(),
	coaLowConfidence: integer("coa_low_confidence").notNull(),
	permitsUpdated24H: integer("permits_updated_24h").notNull(),
	permitsUpdated7D: integer("permits_updated_7d").notNull(),
	permitsUpdated30D: integer("permits_updated_30d").notNull(),
	lastSyncAt: timestamp("last_sync_at", { withTimezone: true, mode: 'string' }),
	lastSyncStatus: varchar("last_sync_status", { length: 20 }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow(),
	parcelSpatialMatches: integer("parcel_spatial_matches").default(0),
	permitsWithScope: integer("permits_with_scope").default(0),
	scopeProjectTypeBreakdown: jsonb("scope_project_type_breakdown"),
	buildingFootprintsTotal: integer("building_footprints_total").default(0).notNull(),
	parcelsWithBuildings: integer("parcels_with_buildings").default(0).notNull(),
	permitsWithScopeTags: integer("permits_with_scope_tags").default(0),
	scopeTagsTop: jsonb("scope_tags_top"),
	permitsWithDetailedTags: integer("permits_with_detailed_tags").default(0),
	tradeResidentialClassified: integer("trade_residential_classified").default(0),
	tradeResidentialTotal: integer("trade_residential_total").default(0),
	tradeCommercialClassified: integer("trade_commercial_classified").default(0),
	tradeCommercialTotal: integer("trade_commercial_total").default(0),
	nullDescriptionCount: integer("null_description_count").default(0),
	nullBuilderNameCount: integer("null_builder_name_count").default(0),
	nullEstConstCostCount: integer("null_est_const_cost_count").default(0),
	nullStreetNumCount: integer("null_street_num_count").default(0),
	nullStreetNameCount: integer("null_street_name_count").default(0),
	nullGeoIdCount: integer("null_geo_id_count").default(0),
	violationCostOutOfRange: integer("violation_cost_out_of_range").default(0),
	violationFutureIssuedDate: integer("violation_future_issued_date").default(0),
	violationMissingStatus: integer("violation_missing_status").default(0),
	violationsTotal: integer("violations_total").default(0),
	schemaColumnCounts: jsonb("schema_column_counts"),
	slaPermitsIngestionHours: numeric("sla_permits_ingestion_hours", { precision: 8, scale:  2 }).default('NULL'),
	inspectionsTotal: integer("inspections_total").default(0),
	inspectionsPermitsScraped: integer("inspections_permits_scraped").default(0),
	inspectionsOutstandingCount: integer("inspections_outstanding_count").default(0),
	inspectionsPassedCount: integer("inspections_passed_count").default(0),
	inspectionsNotPassedCount: integer("inspections_not_passed_count").default(0),
	costEstimatesTotal: integer("cost_estimates_total"),
	costEstimatesFromPermit: integer("cost_estimates_from_permit"),
	costEstimatesFromModel: integer("cost_estimates_from_model"),
	costEstimatesNullCost: integer("cost_estimates_null_cost"),
	timingCalibrationTotal: integer("timing_calibration_total"),
	timingCalibrationAvgSample: integer("timing_calibration_avg_sample"),
	timingCalibrationFreshnessHours: numeric("timing_calibration_freshness_hours", { precision: 6, scale:  1 }),
	costEstimatesLiarGateOverrides: integer("cost_estimates_liar_gate_overrides"),
	costEstimatesZeroTotalBypass: integer("cost_estimates_zero_total_bypass"),
	parcelsTotal: integer("parcels_total"),
	permitsActiveDistinct: integer("permits_active_distinct"),
	mapAreasTotal: integer("map_areas_total"),
	zoningLayerVersion: timestamp("zoning_layer_version", { withTimezone: true, mode: 'string' }),
	permitsLastSeenAt: timestamp("permits_last_seen_at", { withTimezone: true, mode: 'string' }),
	coaLastSeenAt: timestamp("coa_last_seen_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	index("idx_dqs_snapshot_date").using("btree", table.snapshotDate.desc().nullsFirst().op("date_ops")),
	unique("data_quality_snapshots_snapshot_date_key").on(table.snapshotDate),
]);

export const adminAuditLog = pgTable("admin_audit_log", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	adminUid: uuid("admin_uid").notNull(),
	action: text().notNull(),
	targetUid: text("target_uid"),
	oldValue: jsonb("old_value"),
	newValue: jsonb("new_value"),
	reason: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_admin_audit_log_admin").using("btree", table.adminUid.asc().nullsLast().op("uuid_ops"), table.createdAt.desc().nullsFirst().op("uuid_ops")),
	index("idx_admin_audit_log_target").using("btree", table.targetUid.asc().nullsLast().op("timestamptz_ops"), table.createdAt.desc().nullsFirst().op("text_ops")),
	foreignKey({
			columns: [table.adminUid],
			foreignColumns: [users.id],
			name: "fk_admin_audit_log_admin"
		}).onDelete("restrict"),
	pgPolicy("admin_audit_log_select_admin", { as: "permissive", for: "select", to: ["public"], using: sql`(EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.is_admin = true))))` }),
]);

export const tradeSqftRates = pgTable("trade_sqft_rates", {
	tradeSlug: varchar("trade_slug", { length: 50 }).primaryKey().notNull(),
	baseRateSqft: numeric("base_rate_sqft", { precision: 10, scale:  2 }).notNull(),
	structureComplexityFactor: numeric("structure_complexity_factor", { precision: 4, scale:  2 }).default('1.00').notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	check("trade_sqft_rates_base_rate_sqft_check", sql`base_rate_sqft > (0)::numeric`),
	check("trade_sqft_rates_structure_complexity_factor_check", sql`(structure_complexity_factor >= 0.50) AND (structure_complexity_factor <= 3.00)`),
]);

export const wsibRegistry = pgTable("wsib_registry", {
	id: serial().primaryKey().notNull(),
	legalName: varchar("legal_name", { length: 500 }).notNull(),
	tradeName: varchar("trade_name", { length: 500 }),
	legalNameNormalized: varchar("legal_name_normalized", { length: 500 }).notNull(),
	tradeNameNormalized: varchar("trade_name_normalized", { length: 500 }),
	mailingAddress: varchar("mailing_address", { length: 500 }),
	predominantClass: varchar("predominant_class", { length: 10 }).notNull(),
	naicsCode: varchar("naics_code", { length: 20 }),
	naicsDescription: varchar("naics_description", { length: 500 }),
	subclass: varchar({ length: 50 }),
	subclassDescription: text("subclass_description"),
	businessSize: varchar("business_size", { length: 100 }),
	matchConfidence: numeric("match_confidence", { precision: 3, scale:  2 }),
	matchedAt: timestamp("matched_at", { withTimezone: true, mode: 'string' }),
	firstSeenAt: timestamp("first_seen_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	lastSeenAt: timestamp("last_seen_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	linkedEntityId: integer("linked_entity_id"),
	primaryPhone: varchar("primary_phone", { length: 50 }),
	primaryEmail: varchar("primary_email", { length: 200 }),
	website: varchar({ length: 500 }),
	lastEnrichedAt: timestamp("last_enriched_at", { mode: 'string' }),
	isGta: boolean("is_gta").default(false),
}, (table) => [
	index("idx_wsib_class").using("btree", table.predominantClass.asc().nullsLast().op("text_ops")),
	index("idx_wsib_enrichment_queue").using("btree", table.lastEnrichedAt.asc().nullsLast().op("timestamp_ops")).where(sql`((last_enriched_at IS NULL) AND (trade_name IS NOT NULL))`),
	index("idx_wsib_is_gta_unenriched").using("btree", table.isGta.asc().nullsLast().op("bool_ops")).where(sql`((is_gta = true) AND (last_enriched_at IS NULL))`),
	index("idx_wsib_legal_norm").using("btree", table.legalNameNormalized.asc().nullsLast().op("text_ops")),
	index("idx_wsib_legal_trgm").using("gin", table.legalNameNormalized.asc().nullsLast().op("gin_trgm_ops")),
	index("idx_wsib_linked_entity").using("btree", table.linkedEntityId.asc().nullsLast().op("int4_ops")).where(sql`(linked_entity_id IS NOT NULL)`),
	index("idx_wsib_registry_unlinked").using("btree", table.id.asc().nullsLast().op("int4_ops")).where(sql`(linked_entity_id IS NULL)`),
	index("idx_wsib_trade_norm").using("btree", table.tradeNameNormalized.asc().nullsLast().op("text_ops")),
	index("idx_wsib_trade_trgm").using("gin", table.tradeNameNormalized.asc().nullsLast().op("gin_trgm_ops")),
	foreignKey({
			columns: [table.linkedEntityId],
			foreignColumns: [entities.id],
			name: "wsib_registry_linked_entity_id_fkey"
		}),
	unique("wsib_registry_legal_name_normalized_mailing_address_key").on(table.legalNameNormalized, table.mailingAddress),
]);

export const permitsCohortBak20261022T2328Z = pgTable("permits_cohort_bak_20261022t2328z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	neighbourhoodId: integer("neighbourhood_id"),
});

export const addressPointsCohortBak20261014T0105Z = pgTable("address_points_cohort_bak_20261014t0105z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const tradeConfigurations = pgTable("trade_configurations", {
	tradeSlug: varchar("trade_slug", { length: 50 }).primaryKey().notNull(),
	bidPhaseCutoff: varchar("bid_phase_cutoff", { length: 10 }).notNull(),
	workPhaseTarget: varchar("work_phase_target", { length: 10 }).notNull(),
	imminentWindowDays: integer("imminent_window_days").default(14).notNull(),
	allocationPct: numeric("allocation_pct", { precision: 5, scale:  4 }).default('0.0500').notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	multiplierBid: numeric("multiplier_bid", { precision: 4, scale:  2 }).default('2.5').notNull(),
	multiplierWork: numeric("multiplier_work", { precision: 4, scale:  2 }).default('1.5').notNull(),
}, (table) => [
	check("chk_allocation_pct", sql`(allocation_pct >= (0)::numeric) AND (allocation_pct <= (1)::numeric)`),
]);

export const wsibRegistryCohortBak20261013T2238Z = pgTable("wsib_registry_cohort_bak_20261013t2238z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const phaseCalibration = pgTable("phase_calibration", {
	id: serial().primaryKey().notNull(),
	fromPhase: varchar("from_phase", { length: 10 }).notNull(),
	toPhase: varchar("to_phase", { length: 10 }).notNull(),
	permitType: varchar("permit_type", { length: 100 }),
	medianDays: integer("median_days").notNull(),
	p25Days: integer("p25_days").notNull(),
	p75Days: integer("p75_days").notNull(),
	sampleSize: integer("sample_size").notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_phase_calibration_from").using("btree", table.fromPhase.asc().nullsLast().op("text_ops"), table.permitType.asc().nullsLast().op("text_ops")),
	uniqueIndex("idx_phase_calibration_unique").using("btree", sql`from_phase`, sql`to_phase`, sql`COALESCE(permit_type, '__ALL__'::character varying)`),
	check("chk_calibration_from_phase", sql`(from_phase)::text = ANY (ARRAY[('P1'::character varying)::text, ('P2'::character varying)::text, ('P3'::character varying)::text, ('P4'::character varying)::text, ('P5'::character varying)::text, ('P6'::character varying)::text, ('P7a'::character varying)::text, ('P7b'::character varying)::text, ('P7c'::character varying)::text, ('P7d'::character varying)::text, ('P8'::character varying)::text, ('P9'::character varying)::text, ('P10'::character varying)::text, ('P11'::character varying)::text, ('P12'::character varying)::text, ('P13'::character varying)::text, ('P14'::character varying)::text, ('P15'::character varying)::text, ('P16'::character varying)::text, ('P17'::character varying)::text, ('P18'::character varying)::text, ('P19'::character varying)::text, ('P20'::character varying)::text, ('O1'::character varying)::text, ('O2'::character varying)::text, ('O3'::character varying)::text, ('O4'::character varying)::text, ('ISSUED'::character varying)::text])`),
	check("chk_calibration_sample", sql`sample_size >= 5`),
	check("chk_calibration_to_phase", sql`(to_phase)::text = ANY (ARRAY[('P1'::character varying)::text, ('P2'::character varying)::text, ('P3'::character varying)::text, ('P4'::character varying)::text, ('P5'::character varying)::text, ('P6'::character varying)::text, ('P7a'::character varying)::text, ('P7b'::character varying)::text, ('P7c'::character varying)::text, ('P7d'::character varying)::text, ('P8'::character varying)::text, ('P9'::character varying)::text, ('P10'::character varying)::text, ('P11'::character varying)::text, ('P12'::character varying)::text, ('P13'::character varying)::text, ('P14'::character varying)::text, ('P15'::character varying)::text, ('P16'::character varying)::text, ('P17'::character varying)::text, ('P18'::character varying)::text, ('P19'::character varying)::text, ('P20'::character varying)::text, ('O1'::character varying)::text, ('O2'::character varying)::text, ('O3'::character varying)::text, ('O4'::character varying)::text])`),
]);

export const userProfiles = pgTable("user_profiles", {
	userId: uuid("user_id").primaryKey().notNull(),
	tradeSlug: varchar("trade_slug", { length: 50 }),
	displayName: varchar("display_name", { length: 200 }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	fullName: text("full_name"),
	phoneNumber: text("phone_number"),
	companyName: text("company_name"),
	email: text(),
	backupEmail: text("backup_email"),
	defaultTab: text("default_tab"),
	locationMode: text("location_mode"),
	homeBaseLat: numeric("home_base_lat", { precision: 9, scale:  6 }),
	homeBaseLng: numeric("home_base_lng", { precision: 9, scale:  6 }),
	radiusKm: integer("radius_km"),
	supplierSelection: text("supplier_selection"),
	leadViewsCount: integer("lead_views_count").default(0),
	stripeCustomerId: text("stripe_customer_id"),
	onboardingComplete: boolean("onboarding_complete").default(false),
	tosAcceptedAt: timestamp("tos_accepted_at", { withTimezone: true, mode: 'string' }),
	accountDeletedAt: timestamp("account_deleted_at", { withTimezone: true, mode: 'string' }),
	accountPreset: text("account_preset"),
	tradeSlugsOverride: text("trade_slugs_override").array(),
	radiusCapKm: integer("radius_cap_km"),
	newLeadMinCostTier: text("new_lead_min_cost_tier").default('medium').notNull(),
	phaseChanged: boolean("phase_changed").default(true).notNull(),
	lifecycleStalledPref: boolean("lifecycle_stalled_pref").default(true).notNull(),
	startDateUrgent: boolean("start_date_urgent").default(true).notNull(),
	notificationSchedule: text("notification_schedule").default('anytime').notNull(),
	stripeCancelFailedAt: timestamp("stripe_cancel_failed_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	index("idx_user_profiles_account_deleted").using("btree", table.accountDeletedAt.asc().nullsLast().op("timestamptz_ops")).where(sql`(account_deleted_at IS NOT NULL)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_user_profiles_user"
		}).onDelete("cascade"),
	pgPolicy("user_profiles_insert_own", { as: "permissive", for: "insert", to: ["public"], withCheck: sql`(auth.uid() = user_id)`  }),
	pgPolicy("user_profiles_select_own", { as: "permissive", for: "select", to: ["public"] }),
	pgPolicy("user_profiles_update_own", { as: "permissive", for: "update", to: ["public"] }),
	check("chk_account_preset", sql`account_preset = ANY (ARRAY['tradesperson'::text, 'realtor'::text, 'manufacturer'::text, 'supplier'::text])`),
	check("chk_default_tab", sql`default_tab = ANY (ARRAY['feed'::text, 'flight_board'::text])`),
	check("chk_location_mode", sql`location_mode = ANY (ARRAY['gps_live'::text, 'home_base_fixed'::text])`),
	check("chk_location_mode_coords", sql`(location_mode IS NULL) OR ((location_mode = 'gps_live'::text) AND (home_base_lat IS NULL) AND (home_base_lng IS NULL)) OR ((location_mode = 'home_base_fixed'::text) AND (home_base_lat IS NOT NULL) AND (home_base_lng IS NOT NULL))`),
	check("chk_new_lead_min_cost_tier", sql`new_lead_min_cost_tier = ANY (ARRAY['low'::text, 'medium'::text, 'high'::text])`),
	check("chk_notification_schedule", sql`notification_schedule = ANY (ARRAY['morning'::text, 'anytime'::text, 'evening'::text])`),
	check("user_profiles_trade_slug_not_empty", sql`(trade_slug IS NULL) OR (TRIM(BOTH FROM trade_slug) <> ''::text)`),
]);

export const profiles = pgTable("profiles", {
	id: uuid().primaryKey().notNull(),
	isAdmin: boolean("is_admin").default(false).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.id],
			foreignColumns: [users.id],
			name: "profiles_id_fkey"
		}).onDelete("cascade"),
	pgPolicy("profiles_select_own", { as: "permissive", for: "select", to: ["public"], using: sql`(auth.uid() = id)` }),
	pgPolicy("profiles_update_own", { as: "permissive", for: "update", to: ["public"] }),
]);

export const notifications = pgTable("notifications", {
	id: serial().primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	type: varchar({ length: 50 }).notNull(),
	title: varchar({ length: 200 }),
	body: text(),
	permitNum: varchar("permit_num", { length: 30 }),
	tradeSlug: varchar("trade_slug", { length: 50 }),
	channel: varchar({ length: 20 }).default('in_app').notNull(),
	isRead: boolean("is_read").default(false).notNull(),
	isSent: boolean("is_sent").default(false).notNull(),
	sentAt: timestamp("sent_at", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	leadId: varchar("lead_id", { length: 120 }),
}, (table) => [
	index("idx_notifications_dispatch_scan").using("btree", table.isSent.asc().nullsLast().op("bool_ops"), table.createdAt.asc().nullsLast().op("timestamptz_ops")),
	index("idx_notifications_user_created").using("btree", table.userId.asc().nullsLast().op("timestamptz_ops"), table.createdAt.desc().nullsFirst().op("uuid_ops")),
	index("idx_notifications_user_read").using("btree", table.userId.asc().nullsLast().op("uuid_ops"), table.isRead.asc().nullsLast().op("bool_ops")),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_notifications_user"
		}).onDelete("cascade"),
	pgPolicy("notifications_select_own", { as: "permissive", for: "select", to: ["public"], using: sql`(auth.uid() = user_id)` }),
	pgPolicy("notifications_update_own", { as: "permissive", for: "update", to: ["public"] }),
]);

export const permitsCohortBak20261022T2329Z = pgTable("permits_cohort_bak_20261022t2329z", {
	permitNum: varchar("permit_num", { length: 30 }).primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const archetypeCostRates = pgTable("archetype_cost_rates", {
	archetype: text().primaryKey().notNull(),
	costPerSqm: numeric("cost_per_sqm", { precision: 10, scale:  2 }).notNull(),
	costAdjustmentFactor: numeric("cost_adjustment_factor", { precision: 5, scale:  3 }).default('1.000').notNull(),
	escalationIndexBase: numeric("escalation_index_base", { precision: 8, scale:  3 }).notNull(),
	source: text(),
	asOfDate: date("as_of_date").notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	check("archetype_cost_rates_cost_adjustment_factor_check", sql`cost_adjustment_factor > (0)::numeric`),
	check("archetype_cost_rates_cost_per_sqm_check", sql`cost_per_sqm > (0)::numeric`),
	check("archetype_cost_rates_escalation_index_base_check", sql`escalation_index_base > (0)::numeric`),
]);

export const parcelCostLines = pgTable("parcel_cost_lines", {
	id: text().primaryKey().notNull(),
	archetype: text().notNull(),
	baseConfidence: text("base_confidence").notNull(),
	fitPermittedValues: text("fit_permitted_values").array(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.archetype],
			foreignColumns: [archetypeCostRates.archetype],
			name: "parcel_cost_lines_archetype_fkey"
		}),
	check("parcel_cost_lines_base_confidence_check", sql`base_confidence = ANY (ARRAY['high'::text, 'medium'::text, 'low'::text])`),
]);

export const permitScrapeOutcomes = pgTable("permit_scrape_outcomes", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity({ name: "permit_scrape_outcomes_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 9223372036854775807, cache: 1 }),
	permitNum: varchar("permit_num", { length: 30 }),
	yearSeq: varchar("year_seq", { length: 30 }),
	outcome: text().notNull(),
	detail: varchar({ length: 500 }),
	transport: text().notNull(),
	runId: text("run_id"),
	observedAt: timestamp("observed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_permit_scrape_outcomes_observed").using("btree", table.observedAt.asc().nullsLast().op("timestamptz_ops")),
	index("idx_permit_scrape_outcomes_permit").using("btree", table.permitNum.asc().nullsLast().op("text_ops"), table.observedAt.desc().nullsFirst().op("text_ops")),
	check("chk_permit_scrape_outcomes_outcome", sql`outcome = ANY (ARRAY['scraped'::text, 'no_stages'::text, 'no_inspection_link'::text, 'no_target_folders'::text, 'address_not_found'::text, 'waf_blocked'::text, 'transport_error'::text, 'retry_exhausted'::text])`),
	check("chk_permit_scrape_outcomes_subject", sql`num_nonnulls(permit_num, year_seq) >= 1`),
	check("chk_permit_scrape_outcomes_transport", sql`transport = ANY (ARRAY['http'::text, 'browser'::text])`),
]);

export const ravines = pgTable("ravines", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	sourceId: bigint("source_id", { mode: "number" }).notNull(),
	geom: geometry({ type: "multipolygon", srid: 4326 }).notNull(),
	sourceDatasetVersion: text("source_dataset_version").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_ravines_geog_gist").using("gist", sql`((geom)::geography)`),
	index("idx_ravines_geom_gist").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("ravines_source_id_key").on(table.sourceId),
]);

export const adminWatchlist = pgTable("admin_watchlist", {
	id: serial().primaryKey().notNull(),
	adminUid: uuid("admin_uid"),
	leadType: text("lead_type").notNull(),
	leadKey: text("lead_key").notNull(),
	permitNum: text("permit_num"),
	revisionNum: text("revision_num"),
	coaApplicationNumber: text("coa_application_number"),
	addressSnapshot: text("address_snapshot"),
	savedAt: timestamp("saved_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_admin_watchlist_uid_saved").using("btree", table.adminUid.asc().nullsLast().op("uuid_ops"), table.savedAt.desc().nullsFirst().op("timestamptz_ops")),
	foreignKey({
			columns: [table.adminUid],
			foreignColumns: [users.id],
			name: "fk_admin_watchlist_admin"
		}).onDelete("set null"),
	unique("admin_watchlist_uid_key_uniq").on(table.adminUid, table.leadKey),
	pgPolicy("admin_watchlist_delete_own_admin", { as: "permissive", for: "delete", to: ["public"], using: sql`((auth.uid() = admin_uid) AND (EXISTS ( SELECT 1
   FROM profiles
  WHERE ((profiles.id = auth.uid()) AND (profiles.is_admin = true)))))` }),
	pgPolicy("admin_watchlist_insert_own_admin", { as: "permissive", for: "insert", to: ["public"] }),
	pgPolicy("admin_watchlist_select_own_admin", { as: "permissive", for: "select", to: ["public"] }),
	pgPolicy("admin_watchlist_update_own_admin", { as: "permissive", for: "update", to: ["public"] }),
	check("admin_watchlist_lead_type_check", sql`lead_type = ANY (ARRAY['permit'::text, 'coa'::text])`),
	check("admin_watchlist_shape_check", sql`((lead_type = 'permit'::text) AND (permit_num IS NOT NULL) AND (revision_num IS NOT NULL) AND (coa_application_number IS NULL)) OR ((lead_type = 'coa'::text) AND (coa_application_number IS NOT NULL) AND (permit_num IS NULL) AND (revision_num IS NULL))`),
]);

export const suppliers = pgTable("suppliers", {
	id: serial().primaryKey().notNull(),
	name: text().notNull(),
	accountType: text("account_type").notNull(),
	status: text().default('active').notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	check("suppliers_account_type_check", sql`account_type = ANY (ARRAY['supplier_retailer'::text, 'manufacturer'::text, 'rental_co'::text, 'service_co'::text])`),
	check("suppliers_status_check", sql`status = ANY (ARRAY['active'::text, 'inactive'::text, 'suspended'::text])`),
]);

export const notificationDispatches = pgTable("notification_dispatches", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	leadId: varchar("lead_id", { length: 120 }).notNull(),
	type: varchar({ length: 50 }).notNull(),
	torontoDate: date("toronto_date").notNull(),
	pushToken: varchar("push_token", { length: 200 }),
	expoTicketId: varchar("expo_ticket_id", { length: 200 }),
	status: varchar({ length: 20 }).default('sent').notNull(),
	detail: text(),
	dispatchedAt: timestamp("dispatched_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	receiptCheckedAt: timestamp("receipt_checked_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	index("idx_notification_dispatches_receipt_pending").using("btree", table.dispatchedAt.asc().nullsLast().op("timestamptz_ops")).where(sql`(((status)::text = 'sent'::text) AND (expo_ticket_id IS NOT NULL) AND (receipt_checked_at IS NULL))`),
	index("idx_notification_dispatches_ticket").using("btree", table.expoTicketId.asc().nullsLast().op("text_ops")).where(sql`(expo_ticket_id IS NOT NULL)`),
	index("idx_notification_dispatches_user_date").using("btree", table.userId.asc().nullsLast().op("date_ops"), table.torontoDate.asc().nullsLast().op("date_ops")),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_notification_dispatches_user"
		}).onDelete("cascade"),
	unique("notification_dispatches_once_per_day").on(table.userId, table.leadId, table.type, table.torontoDate),
	pgPolicy("notification_dispatches_select_own", { as: "permissive", for: "select", to: ["public"], using: sql`(auth.uid() = user_id)` }),
	check("notification_dispatches_status_check", sql`(status)::text = ANY (ARRAY[('sent'::character varying)::text, ('error'::character varying)::text, ('deferred'::character varying)::text, ('deferred_expired'::character varying)::text, ('stale_dropped'::character varying)::text])`),
]);

export const permitHistory = pgTable("permit_history", {
	id: serial().primaryKey().notNull(),
	permitNum: varchar("permit_num", { length: 30 }).notNull(),
	revisionNum: varchar("revision_num", { length: 10 }).notNull(),
	syncRunId: integer("sync_run_id"),
	fieldName: varchar("field_name", { length: 100 }).notNull(),
	oldValue: text("old_value"),
	newValue: text("new_value"),
	changedAt: timestamp("changed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_permit_history_permit").using("btree", table.permitNum.asc().nullsLast().op("text_ops"), table.revisionNum.asc().nullsLast().op("text_ops")),
	index("idx_permit_history_sync_run").using("btree", table.syncRunId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.permitNum, table.revisionNum],
			foreignColumns: [permits.permitNum, permits.revisionNum],
			name: "fk_permit_history_permits"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.syncRunId],
			foreignColumns: [syncRuns.id],
			name: "fk_permit_history_sync_runs"
		}).onDelete("set null"),
]);

export const zoningPriorityRetailOverlay = pgTable("zoning_priority_retail_overlay", {
	id: serial().primaryKey().notNull(),
	sourceId: integer("source_id").notNull(),
	objectid: integer(),
	znString: text("zn_string"),
	ch600LineType: integer("ch600_line_type"),
	linearNameFullLegal: text("linear_name_full_legal"),
	bylawSectionLink: text("bylaw_section_link"),
	geometry: jsonb().notNull(),
	geom: geometry({ type: "multilinestring", srid: 4326 }).notNull(),
	sourceDatasetVersion: timestamp("source_dataset_version", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_zoning_priority_retail_overlay_geom").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("zoning_priority_retail_overlay_source_id_key").on(table.sourceId),
]);

export const entityProjects = pgTable("entity_projects", {
	id: serial().primaryKey().notNull(),
	entityId: integer("entity_id").notNull(),
	permitNum: varchar("permit_num", { length: 50 }),
	revisionNum: varchar("revision_num", { length: 10 }),
	coaFileNum: varchar("coa_file_num", { length: 50 }),
	role: projectRoleEnum().notNull(),
	observedAt: timestamp("observed_at", { withTimezone: true, mode: 'string' }).defaultNow(),
}, (table) => [
	index("idx_entity_projects_coa").using("btree", table.coaFileNum.asc().nullsLast().op("text_ops")).where(sql`(coa_file_num IS NOT NULL)`),
	index("idx_entity_projects_entity").using("btree", table.entityId.asc().nullsLast().op("int4_ops")),
	index("idx_entity_projects_permit").using("btree", table.permitNum.asc().nullsLast().op("text_ops"), table.revisionNum.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.entityId],
			foreignColumns: [entities.id],
			name: "entity_projects_entity_id_fkey"
		}),
	foreignKey({
			columns: [table.permitNum, table.revisionNum],
			foreignColumns: [permits.permitNum, permits.revisionNum],
			name: "fk_entity_projects_permits"
		}),
	unique("entity_projects_entity_id_permit_num_revision_num_role_key").on(table.entityId, table.permitNum, table.revisionNum, table.role),
	unique("entity_projects_entity_id_coa_file_num_role_key").on(table.entityId, table.coaFileNum, table.role),
]);

export const torontoCentreline = pgTable("toronto_centreline", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	sourceId: bigint("source_id", { mode: "number" }).notNull(),
	geom: geometry({ type: "linestring", srid: 4326 }).notNull(),
	linearNameFull: text("linear_name_full"),
	linearName: text("linear_name"),
	linearNameType: text("linear_name_type"),
	linearNameDir: text("linear_name_dir"),
	featureCodeDesc: text("feature_code_desc").notNull(),
	jurisdiction: text().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	fromIntersectionId: bigint("from_intersection_id", { mode: "number" }),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	toIntersectionId: bigint("to_intersection_id", { mode: "number" }),
	loNumL: text("lo_num_l"),
	hiNumL: text("hi_num_l"),
	loNumR: text("lo_num_r"),
	hiNumR: text("hi_num_r"),
	parityL: text("parity_l"),
	parityR: text("parity_r"),
	onewayDirCodeDesc: text("oneway_dir_code_desc"),
	sourceDatasetVersion: text("source_dataset_version").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_toronto_centreline_geog_gist").using("gist", sql`((geom)::geography)`),
	index("idx_toronto_centreline_geom_gist").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	unique("toronto_centreline_source_id_key").on(table.sourceId),
]);

export const parcelsCohortBak20261022T2330Z = pgTable("parcels_cohort_bak_20261022t2330z", {
	id: integer().primaryKey().notNull(),
	ravineDatasetVersionWhenEnriched: text("ravine_dataset_version_when_enriched"),
});

export const leadViews = pgTable("lead_views", {
	id: serial().primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	leadKey: varchar("lead_key", { length: 100 }).notNull(),
	leadType: varchar("lead_type", { length: 20 }).notNull(),
	permitNum: varchar("permit_num", { length: 30 }),
	revisionNum: varchar("revision_num", { length: 10 }),
	entityId: integer("entity_id"),
	tradeSlug: varchar("trade_slug", { length: 50 }).notNull(),
	viewedAt: timestamp("viewed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	saved: boolean().default(false).notNull(),
	savedAt: timestamp("saved_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	index("idx_lead_views_lead_trade_viewed").using("btree", table.leadKey.asc().nullsLast().op("text_ops"), table.tradeSlug.asc().nullsLast().op("text_ops"), table.viewedAt.asc().nullsLast().op("text_ops"), table.userId.asc().nullsLast().op("text_ops")),
	index("idx_lead_views_saved_at").using("btree", table.savedAt.asc().nullsLast().op("timestamptz_ops")).where(sql`(saved = true)`),
	index("idx_lead_views_user_viewed").using("btree", table.userId.asc().nullsLast().op("timestamptz_ops"), table.viewedAt.desc().nullsFirst().op("timestamptz_ops")),
	index("idx_lead_views_viewed_brin").using("brin", table.viewedAt.asc().nullsLast().op("timestamptz_minmax_ops")),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_lead_views_user"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.entityId],
			foreignColumns: [entities.id],
			name: "lead_views_entity_id_fkey"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.permitNum, table.revisionNum],
			foreignColumns: [permits.permitNum, permits.revisionNum],
			name: "lead_views_permit_num_revision_num_fkey"
		}).onDelete("cascade"),
	unique("lead_views_user_id_lead_key_trade_slug_key").on(table.userId, table.leadKey, table.tradeSlug),
	pgPolicy("lead_views_insert_own", { as: "permissive", for: "insert", to: ["public"], withCheck: sql`(auth.uid() = user_id)`  }),
	pgPolicy("lead_views_select_own", { as: "permissive", for: "select", to: ["public"] }),
	pgPolicy("lead_views_update_own", { as: "permissive", for: "update", to: ["public"] }),
	check("lead_views_check", sql`(((lead_type)::text = 'permit'::text) AND (permit_num IS NOT NULL) AND (revision_num IS NOT NULL) AND (entity_id IS NULL)) OR (((lead_type)::text = 'builder'::text) AND (entity_id IS NOT NULL) AND (permit_num IS NULL) AND (revision_num IS NULL)) OR (((lead_type)::text = 'coa'::text) AND (permit_num IS NULL) AND (revision_num IS NULL) AND (entity_id IS NULL))`),
	check("lead_views_lead_type_check", sql`(lead_type)::text = ANY (ARRAY[('permit'::character varying)::text, ('builder'::character varying)::text, ('coa'::character varying)::text])`),
]);

export const leadAnalytics = pgTable("lead_analytics", {
	leadKey: varchar("lead_key", { length: 100 }).primaryKey().notNull(),
	trackingCount: integer("tracking_count").default(0).notNull(),
	savingCount: integer("saving_count").default(0).notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	leadId: text("lead_id").notNull(),
}, (table) => [
	uniqueIndex("uniq_lead_analytics_lead_id").using("btree", table.leadId.asc().nullsLast().op("text_ops")),
	check("chk_lead_analytics_lead_id_format", sql`(lead_id IS NULL) OR (lead_id ~ '^(permit|coa):.+$'::text)`),
	check("chk_saving_count", sql`saving_count >= 0`),
	check("chk_tracking_count", sql`tracking_count >= 0`),
]);

export const deviceTokens = pgTable("device_tokens", {
	id: serial().primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	pushToken: text("push_token").notNull(),
	platform: varchar({ length: 10 }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_device_tokens_user_id").using("btree", table.userId.asc().nullsLast().op("uuid_ops")),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_device_tokens_user"
		}).onDelete("cascade"),
	unique("device_tokens_user_id_push_token_key").on(table.userId, table.pushToken),
	pgPolicy("device_tokens_insert_own", { as: "permissive", for: "insert", to: ["public"], withCheck: sql`(auth.uid() = user_id)`  }),
	pgPolicy("device_tokens_select_own", { as: "permissive", for: "select", to: ["public"] }),
	pgPolicy("device_tokens_update_own", { as: "permissive", for: "update", to: ["public"] }),
	check("device_tokens_platform_check", sql`(platform)::text = ANY (ARRAY[('ios'::character varying)::text, ('android'::character varying)::text])`),
]);

export const parcelsCohortBak20261022T2331Z = pgTable("parcels_cohort_bak_20261022t2331z", {
	id: integer().primaryKey().notNull(),
	heritageDatasetVersionWhenEnriched: text("heritage_dataset_version_when_enriched"),
});

export const subscribeNonces = pgTable("subscribe_nonces", {
	nonce: text().primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	expiresAt: timestamp("expires_at", { withTimezone: true, mode: 'string' }).default(sql`(now() + '00:15:00'::interval)`).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_subscribe_nonces_user"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userProfiles.userId],
			name: "subscribe_nonces_user_id_fkey"
		}).onDelete("cascade"),
	pgPolicy("subscribe_nonces_delete_own", { as: "permissive", for: "delete", to: ["public"], using: sql`(auth.uid() = user_id)` }),
	pgPolicy("subscribe_nonces_insert_own", { as: "permissive", for: "insert", to: ["public"] }),
	pgPolicy("subscribe_nonces_select_own", { as: "permissive", for: "select", to: ["public"] }),
]);

export const schemaMigrations = pgTable("schema_migrations", {
	filename: text().primaryKey().notNull(),
	appliedAt: timestamp("applied_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	checksum: text().notNull(),
	durationMs: integer("duration_ms").notNull(),
});

export const parcelsCohortBak20261022T2332Z = pgTable("parcels_cohort_bak_20261022t2332z", {
	id: integer().primaryKey().notNull(),
	costFbTotal: numeric("cost_fb_total", { precision: 12, scale:  2 }),
});

export const addressPointsCohortBak20261022T2333Z = pgTable("address_points_cohort_bak_20261022t2333z", {
	addressPointId: integer("address_point_id").primaryKey().notNull(),
	latitude: numeric({ precision: 10, scale:  7 }),
});

export const parcelsCohortBak20261022T2334Z = pgTable("parcels_cohort_bak_20261022t2334z", {
	id: integer().primaryKey().notNull(),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
});

export const wsibRegistryCohortBak20261022T2335Z = pgTable("wsib_registry_cohort_bak_20261022t2335z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const parcelsCohortBak20261022T2337Z = pgTable("parcels_cohort_bak_20261022t2337z", {
	id: integer().primaryKey().notNull(),
	isCornerLot: boolean("is_corner_lot"),
});

export const parcelsCohortBak20261019T2009Z = pgTable("parcels_cohort_bak_20261019t2009z", {
	id: integer().primaryKey().notNull(),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
});

export const universalStreamCatalog = pgTable("universal_stream_catalog", {
	seq: integer().primaryKey().notNull(),
	sourceRowNum: integer("source_row_num").notNull(),
	lifecycleGroup: varchar("lifecycle_group", { length: 10 }).notNull(),
	groupLabel: varchar("group_label", { length: 60 }).notNull(),
	lifecycleBlock: varchar("lifecycle_block", { length: 10 }).notNull(),
	blockLabel: varchar("block_label", { length: 60 }).notNull(),
	lifecycleStage: varchar("lifecycle_stage", { length: 5 }).notNull(),
	stageLabel: varchar("stage_label", { length: 120 }).notNull(),
	source: varchar({ length: 30 }).notNull(),
	status: varchar({ length: 60 }).notNull(),
	phase: varchar({ length: 40 }),
	bidValue: numeric("bid_value", { precision: 3, scale:  2 }),
	loopMarker: varchar("loop_marker", { length: 80 }),
	groupColor: varchar("group_color", { length: 7 }),
	groupIcon: varchar("group_icon", { length: 8 }),
	blockColor: varchar("block_color", { length: 7 }),
	blockIcon: varchar("block_icon", { length: 8 }),
	stageColor: varchar("stage_color", { length: 7 }),
	stageIcon: varchar("stage_icon", { length: 8 }),
	rowsCount: integer("rows_count"),
}, (table) => [
	index("idx_universal_stream_catalog_block").using("btree", table.lifecycleBlock.asc().nullsLast().op("text_ops")),
	index("idx_universal_stream_catalog_group").using("btree", table.lifecycleGroup.asc().nullsLast().op("text_ops")),
	check("universal_stream_catalog_bid_value_check", sql`(bid_value IS NULL) OR ((bid_value >= (0)::numeric) AND (bid_value <= (1)::numeric))`),
	check("universal_stream_catalog_source_check", sql`(source)::text = ANY (ARRAY[('coa.status'::character varying)::text, ('permits.status'::character varying)::text, ('insp.stage'::character varying)::text])`),
]);

export const entityContacts = pgTable("entity_contacts", {
	id: serial().primaryKey().notNull(),
	entityId: integer("entity_id").notNull(),
	contactType: varchar("contact_type", { length: 20 }),
	contactValue: varchar("contact_value", { length: 500 }),
	source: varchar({ length: 50 }).default('user').notNull(),
	contributedBy: varchar("contributed_by", { length: 100 }),
	verified: boolean().default(false).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_entity_contacts_entity").using("btree", table.entityId.asc().nullsLast().op("int4_ops")),
	index("idx_entity_contacts_type").using("btree", table.contactType.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.entityId],
			foreignColumns: [entities.id],
			name: "entity_contacts_entity_id_fkey"
		}).onDelete("cascade"),
	unique("uq_entity_contacts_type_value").on(table.entityId, table.contactType, table.contactValue),
]);

export const permitTypeClassifications = pgTable("permit_type_classifications", {
	permitType: text("permit_type").primaryKey().notNull(),
	class: permitTypeClass().default('unclassified').notNull(),
	notes: text(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
});

export const pipelineRuns = pgTable("pipeline_runs", {
	id: serial().primaryKey().notNull(),
	pipeline: text().notNull(),
	startedAt: timestamp("started_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	completedAt: timestamp("completed_at", { withTimezone: true, mode: 'string' }),
	status: text().default('running').notNull(),
	recordsTotal: integer("records_total").default(0),
	recordsNew: integer("records_new").default(0),
	recordsUpdated: integer("records_updated").default(0),
	errorMessage: text("error_message"),
	durationMs: integer("duration_ms"),
	recordsMeta: jsonb("records_meta"),
}, (table) => [
	index("idx_pipeline_runs_lookup").using("btree", table.pipeline.asc().nullsLast().op("text_ops"), table.startedAt.desc().nullsFirst().op("text_ops")),
]);

export const parcelBuildings = pgTable("parcel_buildings", {
	id: serial().primaryKey().notNull(),
	parcelId: integer("parcel_id").notNull(),
	buildingId: integer("building_id").notNull(),
	isPrimary: boolean("is_primary").default(false).notNull(),
	structureType: varchar("structure_type", { length: 20 }).default('other').notNull(),
	linkedAt: timestamp("linked_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	matchType: varchar("match_type", { length: 30 }).default('polygon').notNull(),
	confidence: numeric({ precision: 3, scale:  2 }).default('0.85').notNull(),
}, (table) => [
	index("idx_parcel_buildings_building").using("btree", table.buildingId.asc().nullsLast().op("int4_ops")),
	uniqueIndex("idx_parcel_buildings_one_primary").using("btree", table.parcelId.asc().nullsLast().op("int4_ops")).where(sql`(is_primary = true)`),
	index("idx_parcel_buildings_parcel").using("btree", table.parcelId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.buildingId],
			foreignColumns: [buildingFootprints.id],
			name: "parcel_buildings_building_id_fkey"
		}),
	foreignKey({
			columns: [table.parcelId],
			foreignColumns: [parcels.id],
			name: "parcel_buildings_parcel_id_fkey"
		}),
	unique("parcel_buildings_parcel_id_building_id_key").on(table.parcelId, table.buildingId),
]);

export const buildingFootprints = pgTable("building_footprints", {
	id: serial().primaryKey().notNull(),
	sourceId: varchar("source_id", { length: 50 }).notNull(),
	geometry: jsonb().notNull(),
	footprintAreaSqm: numeric("footprint_area_sqm", { precision: 12, scale:  2 }),
	footprintAreaSqft: numeric("footprint_area_sqft", { precision: 12, scale:  2 }),
	maxHeightM: numeric("max_height_m", { precision: 8, scale:  2 }),
	minHeightM: numeric("min_height_m", { precision: 8, scale:  2 }),
	elevZ: numeric("elev_z", { precision: 8, scale:  2 }),
	estimatedStories: integer("estimated_stories"),
	centroidLat: numeric("centroid_lat", { precision: 10, scale:  7 }),
	centroidLng: numeric("centroid_lng", { precision: 10, scale:  7 }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	geom: geometry({ type: "geometry", srid: 4326 }),
}, (table) => [
	index("idx_building_footprints_centroid").using("btree", table.centroidLat.asc().nullsLast().op("numeric_ops"), table.centroidLng.asc().nullsLast().op("numeric_ops")),
	index("idx_building_footprints_geom_gist").using("gist", table.geom.asc().nullsLast().op("gist_geometry_ops_2d")),
	index("idx_building_footprints_source").using("btree", table.sourceId.asc().nullsLast().op("text_ops")),
	unique("building_footprints_source_id_key").on(table.sourceId),
]);

export const wsibRegistryCohortBak20261022T2336Z = pgTable("wsib_registry_cohort_bak_20261022t2336z", {
	id: integer().primaryKey().notNull(),
	isGta: boolean("is_gta"),
});

export const syncRuns = pgTable("sync_runs", {
	id: serial().primaryKey().notNull(),
	startedAt: timestamp("started_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	completedAt: timestamp("completed_at", { withTimezone: true, mode: 'string' }),
	status: varchar({ length: 20 }).default('running').notNull(),
	recordsTotal: integer("records_total").default(0).notNull(),
	recordsNew: integer("records_new").default(0).notNull(),
	recordsUpdated: integer("records_updated").default(0).notNull(),
	recordsUnchanged: integer("records_unchanged").default(0).notNull(),
	recordsErrors: integer("records_errors").default(0).notNull(),
	errorMessage: text("error_message"),
	snapshotPath: varchar("snapshot_path", { length: 500 }),
	durationMs: integer("duration_ms"),
});

export const phaseStayCalibration = pgTable("phase_stay_calibration", {
	permitType: varchar("permit_type", { length: 100 }),
	phase: varchar({ length: 20 }),
	medianDays: integer("median_days"),
	p25Days: integer("p25_days"),
	p75Days: integer("p75_days"),
	sampleSize: integer("sample_size").notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	fromSeq: integer("from_seq"),
	toSeq: integer("to_seq"),
	projectType: varchar("project_type", { length: 50 }),
	coaTypeClass: varchar("coa_type_class", { length: 30 }),
}, (table) => [
	index("idx_phase_stay_calibration_lookup").using("btree", table.permitType.asc().nullsLast().op("text_ops"), table.phase.asc().nullsLast().op("text_ops")),
	uniqueIndex("phase_stay_calibration_permit_legacy_unique").using("btree", table.permitType.asc().nullsLast().op("text_ops"), table.phase.asc().nullsLast().op("text_ops")).where(sql`(permit_type IS NOT NULL)`),
	unique("phase_stay_calibration_new_unique").on(table.permitType, table.fromSeq, table.toSeq, table.projectType, table.coaTypeClass),
	check("phase_stay_calibration_percentiles_ordered", sql`(p25_days IS NULL) OR (p75_days IS NULL) OR (p25_days <= p75_days)`),
	check("phase_stay_calibration_sample_size_nonneg", sql`sample_size >= 0`),
]);

export const stripeWebhookEvents = pgTable("stripe_webhook_events", {
	eventId: text("event_id").primaryKey().notNull(),
	processedAt: timestamp("processed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	eventType: text("event_type"),
	stripeCustomerId: text("stripe_customer_id"),
}, (table) => [
	index("idx_stripe_webhook_events_customer").using("btree", table.stripeCustomerId.asc().nullsLast().op("text_ops"), table.processedAt.desc().nullsFirst().op("text_ops")),
]);

export const leadTrades = pgTable("lead_trades", {
	id: serial().primaryKey().notNull(),
	leadId: text("lead_id").notNull(),
	tradeId: integer("trade_id").notNull(),
	tier: integer(),
	confidence: numeric({ precision: 3, scale:  2 }),
	isActive: boolean("is_active").default(true).notNull(),
	phase: varchar({ length: 20 }),
	leadScore: integer("lead_score").default(0).notNull(),
	classifiedAt: timestamp("classified_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	attachmentBasis: text("attachment_basis"),
}, (table) => [
	index("idx_lead_trades_active").using("btree", table.isActive.asc().nullsLast().op("bool_ops")),
	index("idx_lead_trades_lead").using("btree", table.leadId.asc().nullsLast().op("text_ops")),
	index("idx_lead_trades_trade").using("btree", table.tradeId.asc().nullsLast().op("int4_ops")),
	index("idx_lead_trades_trade_active").using("btree", table.tradeId.asc().nullsLast().op("int4_ops")).where(sql`is_active`),
	foreignKey({
			columns: [table.tradeId],
			foreignColumns: [trades.id],
			name: "lead_trades_trade_id_fkey"
		}),
	unique("lead_trades_lead_id_trade_id_key").on(table.leadId, table.tradeId),
	check("lead_trades_attachment_basis_check", sql`(attachment_basis IS NULL) OR (attachment_basis = ANY (ARRAY['evidence'::text, 'inference'::text]))`),
	check("lead_trades_confidence_check", sql`(confidence IS NULL) OR ((confidence >= (0)::numeric) AND (confidence <= (1)::numeric))`),
	check("lead_trades_lead_id_check", sql`lead_id ~ '^(permit|coa):.+$'::text`),
	check("lead_trades_tier_check", sql`(tier IS NULL) OR (tier = ANY (ARRAY[1, 2, 3]))`),
]);

export const permitPhaseTransitions = pgTable("permit_phase_transitions", {
	id: serial().primaryKey().notNull(),
	permitNum: varchar("permit_num", { length: 30 }).notNull(),
	revisionNum: varchar("revision_num", { length: 10 }).notNull(),
	fromPhase: varchar("from_phase", { length: 10 }),
	toPhase: varchar("to_phase", { length: 10 }).notNull(),
	transitionedAt: timestamp("transitioned_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	permitType: varchar("permit_type", { length: 100 }),
	neighbourhoodId: integer("neighbourhood_id"),
}, (table) => [
	index("idx_phase_transitions_neighbourhood").using("btree", table.neighbourhoodId.asc().nullsLast().op("int4_ops"), table.fromPhase.asc().nullsLast().op("text_ops"), table.toPhase.asc().nullsLast().op("text_ops")),
	index("idx_phase_transitions_pair").using("btree", table.fromPhase.asc().nullsLast().op("text_ops"), table.toPhase.asc().nullsLast().op("text_ops")),
	index("idx_phase_transitions_permit").using("btree", table.permitNum.asc().nullsLast().op("timestamptz_ops"), table.revisionNum.asc().nullsLast().op("text_ops"), table.transitionedAt.desc().nullsFirst().op("timestamptz_ops")),
	index("idx_phase_transitions_target").using("btree", table.toPhase.asc().nullsLast().op("timestamptz_ops"), table.transitionedAt.desc().nullsFirst().op("timestamptz_ops")),
	foreignKey({
			columns: [table.permitNum, table.revisionNum],
			foreignColumns: [permits.permitNum, permits.revisionNum],
			name: "fk_transitions_permit"
		}).onDelete("cascade"),
	check("chk_transitions_from_phase", sql`(from_phase IS NULL) OR ((from_phase)::text = ANY (ARRAY[('P1'::character varying)::text, ('P2'::character varying)::text, ('P3'::character varying)::text, ('P4'::character varying)::text, ('P5'::character varying)::text, ('P6'::character varying)::text, ('P7a'::character varying)::text, ('P7b'::character varying)::text, ('P7c'::character varying)::text, ('P7d'::character varying)::text, ('P8'::character varying)::text, ('P9'::character varying)::text, ('P10'::character varying)::text, ('P11'::character varying)::text, ('P12'::character varying)::text, ('P13'::character varying)::text, ('P14'::character varying)::text, ('P15'::character varying)::text, ('P16'::character varying)::text, ('P17'::character varying)::text, ('P18'::character varying)::text, ('P19'::character varying)::text, ('P20'::character varying)::text, ('O1'::character varying)::text, ('O2'::character varying)::text, ('O3'::character varying)::text, ('O4'::character varying)::text]))`),
	check("chk_transitions_to_phase", sql`(to_phase)::text = ANY (ARRAY[('P1'::character varying)::text, ('P2'::character varying)::text, ('P3'::character varying)::text, ('P4'::character varying)::text, ('P5'::character varying)::text, ('P6'::character varying)::text, ('P7a'::character varying)::text, ('P7b'::character varying)::text, ('P7c'::character varying)::text, ('P7d'::character varying)::text, ('P8'::character varying)::text, ('P9'::character varying)::text, ('P10'::character varying)::text, ('P11'::character varying)::text, ('P12'::character varying)::text, ('P13'::character varying)::text, ('P14'::character varying)::text, ('P15'::character varying)::text, ('P16'::character varying)::text, ('P17'::character varying)::text, ('P18'::character varying)::text, ('P19'::character varying)::text, ('P20'::character varying)::text, ('O1'::character varying)::text, ('O2'::character varying)::text, ('O3'::character varying)::text, ('O4'::character varying)::text])`),
]);

export const lifecycleStatusHistoryCohortBak20261020T1728Z = pgTable("lifecycle_status_history_cohort_bak_20261020t1728z", {
	dk: text(),
	nk: text(),
});

export const coaApplicationsCohortBak20261020T1740Z = pgTable("coa_applications_cohort_bak_20261020t1740z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
	status: varchar({ length: 50 }),
});

export const coaApplicationsCohortBak20261020T1728Z = pgTable("coa_applications_cohort_bak_20261020t1728z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
	status: varchar({ length: 50 }),
});

export const lifecycleStatusHistoryCohortBak20261020T1740Z = pgTable("lifecycle_status_history_cohort_bak_20261020t1740z", {
	dk: text(),
	nk: text(),
});

export const coaApplicationsCohortBak20261020T1741Z = pgTable("coa_applications_cohort_bak_20261020t1741z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
});

export const coaApplicationsCohortBak20261020T1811Z = pgTable("coa_applications_cohort_bak_20261020t1811z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
	status: varchar({ length: 50 }),
});

export const lifecycleStatusHistoryCohortBak20261020T1811Z = pgTable("lifecycle_status_history_cohort_bak_20261020t1811z", {
	dk: text(),
	nk: text(),
});

export const coaApplicationsCohortBak20261020T1812Z = pgTable("coa_applications_cohort_bak_20261020t1812z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
});

export const parcelsCohortBak20261020T1841Z = pgTable("parcels_cohort_bak_20261020t1841z", {
	id: integer().primaryKey().notNull(),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
});

export const coaNoticeVariancesBak20261022 = pgTable("coa_notice_variances_bak_20261022", {
	varianceKey: text("variance_key"),
	sourceFamily: text("source_family"),
	applicationNumber: varchar("application_number", { length: 50 }),
	itemOrdinal: smallint("item_ordinal"),
	hearingDate: date("hearing_date"),
	decisionMailedOn: date("decision_mailed_on"),
	decision: text(),
	decisionSource: text("decision_source"),
	citedBylaw: text("cited_bylaw"),
	citationKind: text("citation_kind"),
	regulationIdAsCited: text("regulation_id_as_cited"),
	exceptionRef: text("exception_ref"),
	zoningAsStated: text("zoning_as_stated"),
	target: text(),
	targetStatus: text("target_status"),
	bound: text(),
	requiredValue: numeric("required_value"),
	requiredUnit: text("required_unit"),
	proposedValue: numeric("proposed_value"),
	proposedUnit: text("proposed_unit"),
	parseStatus: text("parse_status"),
	parseConfidence: text("parse_confidence"),
	qualified: boolean(),
	sourceSha256: char("source_sha256", { length: 64 }),
	sourcePage: integer("source_page"),
	extractorVersion: text("extractor_version"),
	vocabVersion: text("vocab_version"),
	retiredAt: timestamp("retired_at", { withTimezone: true, mode: 'string' }),
	loadedAt: timestamp("loaded_at", { withTimezone: true, mode: 'string' }),
});

export const coaApplicationsCohortBak20261022T2339Z = pgTable("coa_applications_cohort_bak_20261022t2339z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
});

export const coaApplicationsCohortBak20261022T2340Z = pgTable("coa_applications_cohort_bak_20261022t2340z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
	status: varchar({ length: 50 }),
});

export const coaNoticeVariances = pgTable("coa_notice_variances", {
	varianceKey: text("variance_key").primaryKey().notNull(),
	sourceFamily: text("source_family").notNull(),
	applicationNumber: varchar("application_number", { length: 50 }).notNull(),
	itemOrdinal: smallint("item_ordinal").notNull(),
	hearingDate: date("hearing_date").notNull(),
	decisionMailedOn: date("decision_mailed_on"),
	decision: text().notNull(),
	decisionSource: text("decision_source").notNull(),
	citedBylaw: text("cited_bylaw"),
	citationKind: text("citation_kind").notNull(),
	regulationIdAsCited: text("regulation_id_as_cited"),
	exceptionRef: text("exception_ref"),
	zoningAsStated: text("zoning_as_stated"),
	target: text().notNull(),
	targetStatus: text("target_status").notNull(),
	bound: text(),
	requiredValue: numeric("required_value"),
	requiredUnit: text("required_unit"),
	proposedValue: numeric("proposed_value"),
	proposedUnit: text("proposed_unit"),
	parseStatus: text("parse_status").notNull(),
	parseConfidence: text("parse_confidence").notNull(),
	qualified: boolean().notNull(),
	sourceSha256: char("source_sha256", { length: 64 }).notNull(),
	sourcePage: integer("source_page"),
	extractorVersion: text("extractor_version").notNull(),
	vocabVersion: text("vocab_version").notNull(),
	retiredAt: timestamp("retired_at", { withTimezone: true, mode: 'string' }),
	loadedAt: timestamp("loaded_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	docType: text("doc_type").notNull(),
	sourceBatch: text("source_batch").notNull(),
}, (table) => [
	index("idx_coa_notice_variances_application").using("btree", table.applicationNumber.asc().nullsLast().op("text_ops")),
	index("idx_coa_notice_variances_target_live").using("btree", table.target.asc().nullsLast().op("text_ops"), table.targetStatus.asc().nullsLast().op("text_ops")).where(sql`(retired_at IS NULL)`),
	unique("uq_coa_notice_variances_item").on(table.sourceFamily, table.applicationNumber, table.itemOrdinal),
	check("chk_cnv_bound", sql`(bound IS NULL) OR (bound = ANY (ARRAY['min'::text, 'max'::text, 'exact'::text]))`),
	check("chk_cnv_citation_kind", sql`citation_kind = ANY (ARRAY['chapter_regulation'::text, 'exception_clause'::text, 'former_bylaw_section'::text, 'none'::text])`),
	check("chk_cnv_cited_bylaw", sql`(cited_bylaw IS NULL) OR (cited_bylaw ~ '^[0-9][0-9-]*[A-Z]?$'::text)`),
	check("chk_cnv_decision", sql`decision = ANY (ARRAY['approved'::text, 'approved_with_conditions'::text, 'refused'::text, 'unknown'::text, 'pending'::text])`),
	check("chk_cnv_decision_source", sql`decision_source = ANY (ARRAY['committee'::text, 'delegated'::text, 'unknown'::text])`),
	check("chk_cnv_doc_type", sql`doc_type = ANY (ARRAY['decision_notice'::text, 'hearing_notice'::text])`),
	check("chk_cnv_item_ordinal", sql`item_ordinal > 0`),
	check("chk_cnv_pair_values", sql`(parse_status <> 'pair'::text) OR ((required_value IS NOT NULL) AND (proposed_value IS NOT NULL) AND (required_unit IS NOT NULL) AND (proposed_unit IS NOT NULL))`),
	check("chk_cnv_parse_confidence", sql`parse_confidence = ANY (ARRAY['high'::text, 'medium'::text, 'low'::text])`),
	check("chk_cnv_parse_status", sql`parse_status = ANY (ARRAY['pair'::text, 'no_required_value'::text, 'no_proposed_value'::text, 'unit_family_mismatch'::text, 'multi_value_ambiguous'::text, 'side_ambiguous'::text, 'no_split'::text, 'target_unit_mismatch'::text])`),
	check("chk_cnv_proposed_unit", sql`(proposed_unit IS NULL) OR (proposed_unit = ANY (ARRAY['m'::text, 'cm'::text, 'm2'::text, 'pct'::text, 'ratio'::text, 'storeys'::text, 'spaces'::text, 'units'::text]))`),
	check("chk_cnv_proposed_value", sql`(proposed_value IS NULL) OR (proposed_value >= (0)::numeric)`),
	check("chk_cnv_required_unit", sql`(required_unit IS NULL) OR (required_unit = ANY (ARRAY['m'::text, 'cm'::text, 'm2'::text, 'pct'::text, 'ratio'::text, 'storeys'::text, 'spaces'::text, 'units'::text]))`),
	check("chk_cnv_required_value", sql`(required_value IS NULL) OR (required_value >= (0)::numeric)`),
	check("chk_cnv_source_batch", sql`source_batch ~ '^coa-[0-9]{4}-(decisions|[a-z])$'::text`),
	check("chk_cnv_source_family", sql`source_family = ANY (ARRAY['toronto_ca_decision_pdf'::text, 'aic_values_batch'::text])`),
	check("chk_cnv_source_page", sql`(source_page IS NULL) OR (source_page > 0)`),
	check("chk_cnv_source_page_family", sql`(source_family = 'toronto_ca_decision_pdf'::text) = (source_page IS NOT NULL)`),
	check("chk_cnv_source_sha256", sql`source_sha256 ~ '^[0-9a-f]{64}$'::text`),
	check("chk_cnv_target_coherent", sql`(target_status = 'mapped'::text) = (target <> ALL (ARRAY['unmapped'::text, 'ambiguous'::text]))`),
	check("chk_cnv_target_sentinel", sql`(target_status = 'mapped'::text) OR (target = target_status)`),
	check("chk_cnv_target_status", sql`target_status = ANY (ARRAY['mapped'::text, 'ambiguous'::text, 'unmapped'::text])`),
	check("chk_cnv_variance_key", sql`variance_key = ((((source_family || '|'::text) || (application_number)::text) || '|'::text) || (item_ordinal)::text)`),
]);

export const coaPlanFacts = pgTable("coa_plan_facts", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	lotAreaM2: numeric("lot_area_m2"),
	lotDepthM: numeric("lot_depth_m"),
	lotFrontageM: numeric("lot_frontage_m"),
	establishedGrade: numeric("established_grade"),
	existingCoverageM2: numeric("existing_coverage_m2"),
	existingGfaM2: numeric("existing_gfa_m2"),
	existingHeightM: numeric("existing_height_m"),
	existingStoreys: numeric("existing_storeys"),
	frontLandscapedPct: numeric("front_landscaped_pct"),
	frontSoftPct: numeric("front_soft_pct"),
	rearSoftPct: numeric("rear_soft_pct"),
	proposedBedrooms: numeric("proposed_bedrooms"),
	proposedCoverageM2: numeric("proposed_coverage_m2"),
	proposedCoveragePct: numeric("proposed_coverage_pct"),
	proposedDepthM: numeric("proposed_depth_m"),
	proposedFsi: numeric("proposed_fsi"),
	proposedGfaBasementM2: numeric("proposed_gfa_basement_m2"),
	proposedGfaFirstM2: numeric("proposed_gfa_first_m2"),
	proposedGfaSecondM2: numeric("proposed_gfa_second_m2"),
	proposedGfaThirdM2: numeric("proposed_gfa_third_m2"),
	proposedGfaTotalM2: numeric("proposed_gfa_total_m2"),
	proposedHeightM: numeric("proposed_height_m"),
	proposedLengthM: numeric("proposed_length_m"),
	proposedMainWallHeightM: numeric("proposed_main_wall_height_m"),
	proposedStoreys: numeric("proposed_storeys"),
	proposedUnits: numeric("proposed_units"),
	proposedSetbackFrontM: numeric("proposed_setback_front_m"),
	proposedSetbackRearM: numeric("proposed_setback_rear_m"),
	proposedSetbackSideFlankM: numeric("proposed_setback_side_flank_m"),
	proposedSetbackSideLeftM: numeric("proposed_setback_side_left_m"),
	proposedSetbackSideRightM: numeric("proposed_setback_side_right_m"),
	cornerLot: boolean("corner_lot"),
	sourceBatch: text("source_batch").notNull(),
	sourceSha256: char("source_sha256", { length: 64 }).notNull(),
	loadedAt: timestamp("loaded_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	check("chk_cpf_established_grade", sql`(established_grade IS NULL) OR (established_grade >= (0)::numeric)`),
	check("chk_cpf_existing_coverage_m2", sql`(existing_coverage_m2 IS NULL) OR (existing_coverage_m2 >= (0)::numeric)`),
	check("chk_cpf_existing_gfa_m2", sql`(existing_gfa_m2 IS NULL) OR (existing_gfa_m2 >= (0)::numeric)`),
	check("chk_cpf_existing_height_m", sql`(existing_height_m IS NULL) OR (existing_height_m >= (0)::numeric)`),
	check("chk_cpf_existing_storeys", sql`(existing_storeys IS NULL) OR (existing_storeys >= (0)::numeric)`),
	check("chk_cpf_front_landscaped_pct", sql`(front_landscaped_pct IS NULL) OR (front_landscaped_pct >= (0)::numeric)`),
	check("chk_cpf_front_soft_pct", sql`(front_soft_pct IS NULL) OR (front_soft_pct >= (0)::numeric)`),
	check("chk_cpf_lot_area_m2", sql`(lot_area_m2 IS NULL) OR (lot_area_m2 >= (0)::numeric)`),
	check("chk_cpf_lot_depth_m", sql`(lot_depth_m IS NULL) OR (lot_depth_m >= (0)::numeric)`),
	check("chk_cpf_lot_frontage_m", sql`(lot_frontage_m IS NULL) OR (lot_frontage_m >= (0)::numeric)`),
	check("chk_cpf_proposed_bedrooms", sql`(proposed_bedrooms IS NULL) OR (proposed_bedrooms >= (0)::numeric)`),
	check("chk_cpf_proposed_coverage_m2", sql`(proposed_coverage_m2 IS NULL) OR (proposed_coverage_m2 >= (0)::numeric)`),
	check("chk_cpf_proposed_coverage_pct", sql`(proposed_coverage_pct IS NULL) OR (proposed_coverage_pct >= (0)::numeric)`),
	check("chk_cpf_proposed_depth_m", sql`(proposed_depth_m IS NULL) OR (proposed_depth_m >= (0)::numeric)`),
	check("chk_cpf_proposed_fsi", sql`(proposed_fsi IS NULL) OR (proposed_fsi >= (0)::numeric)`),
	check("chk_cpf_proposed_gfa_basement_m2", sql`(proposed_gfa_basement_m2 IS NULL) OR (proposed_gfa_basement_m2 >= (0)::numeric)`),
	check("chk_cpf_proposed_gfa_first_m2", sql`(proposed_gfa_first_m2 IS NULL) OR (proposed_gfa_first_m2 >= (0)::numeric)`),
	check("chk_cpf_proposed_gfa_second_m2", sql`(proposed_gfa_second_m2 IS NULL) OR (proposed_gfa_second_m2 >= (0)::numeric)`),
	check("chk_cpf_proposed_gfa_third_m2", sql`(proposed_gfa_third_m2 IS NULL) OR (proposed_gfa_third_m2 >= (0)::numeric)`),
	check("chk_cpf_proposed_gfa_total_m2", sql`(proposed_gfa_total_m2 IS NULL) OR (proposed_gfa_total_m2 >= (0)::numeric)`),
	check("chk_cpf_proposed_height_m", sql`(proposed_height_m IS NULL) OR (proposed_height_m >= (0)::numeric)`),
	check("chk_cpf_proposed_length_m", sql`(proposed_length_m IS NULL) OR (proposed_length_m >= (0)::numeric)`),
	check("chk_cpf_proposed_main_wall_height_m", sql`(proposed_main_wall_height_m IS NULL) OR (proposed_main_wall_height_m >= (0)::numeric)`),
	check("chk_cpf_proposed_setback_front_m", sql`(proposed_setback_front_m IS NULL) OR (proposed_setback_front_m >= (0)::numeric)`),
	check("chk_cpf_proposed_setback_rear_m", sql`(proposed_setback_rear_m IS NULL) OR (proposed_setback_rear_m >= (0)::numeric)`),
	check("chk_cpf_proposed_setback_side_flank_m", sql`(proposed_setback_side_flank_m IS NULL) OR (proposed_setback_side_flank_m >= (0)::numeric)`),
	check("chk_cpf_proposed_setback_side_left_m", sql`(proposed_setback_side_left_m IS NULL) OR (proposed_setback_side_left_m >= (0)::numeric)`),
	check("chk_cpf_proposed_setback_side_right_m", sql`(proposed_setback_side_right_m IS NULL) OR (proposed_setback_side_right_m >= (0)::numeric)`),
	check("chk_cpf_proposed_storeys", sql`(proposed_storeys IS NULL) OR (proposed_storeys >= (0)::numeric)`),
	check("chk_cpf_proposed_units", sql`(proposed_units IS NULL) OR (proposed_units >= (0)::numeric)`),
	check("chk_cpf_rear_soft_pct", sql`(rear_soft_pct IS NULL) OR (rear_soft_pct >= (0)::numeric)`),
	check("chk_cpf_source_batch", sql`source_batch ~ '^coa-[0-9]{4}-[a-z]$'::text`),
	check("chk_cpf_source_sha256", sql`source_sha256 ~ '^[0-9a-f]{64}$'::text`),
]);

export const lifecycleStatusHistoryCohortBak20261022T2340Z = pgTable("lifecycle_status_history_cohort_bak_20261022t2340z", {
	dk: text(),
	nk: text(),
});

export const coaApplicationsCohortBak20261022T2343Z = pgTable("coa_applications_cohort_bak_20261022t2343z", {
	id: integer().primaryKey().notNull(),
	bylawMaxFsi: numeric("bylaw_max_fsi", { precision: 6, scale:  3 }),
});

export const coaApplicationsCohortBak20261020T1932Z = pgTable("coa_applications_cohort_bak_20261020t1932z", {
	id: integer().primaryKey().notNull(),
	bylawMaxFsi: numeric("bylaw_max_fsi", { precision: 6, scale:  3 }),
});

export const coaApplicationsCohortBak20261020T2100Z = pgTable("coa_applications_cohort_bak_20261020t2100z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
	status: varchar({ length: 50 }),
});

export const lifecycleStatusHistoryCohortBak20261020T2100Z = pgTable("lifecycle_status_history_cohort_bak_20261020t2100z", {
	dk: text(),
	nk: text(),
});

export const coaApplicationsCohortBak20261020T2101Z = pgTable("coa_applications_cohort_bak_20261020t2101z", {
	applicationNumber: varchar("application_number", { length: 50 }).primaryKey().notNull(),
	dataHash: varchar("data_hash", { length: 64 }),
});

export const coaApplicationsCohortBak20261020T2103Z = pgTable("coa_applications_cohort_bak_20261020t2103z", {
	id: integer().primaryKey().notNull(),
	bylawMaxFsi: numeric("bylaw_max_fsi", { precision: 6, scale:  3 }),
});

export const ravinesCohortBak20261022T2043Z = pgTable("ravines_cohort_bak_20261022t2043z", {
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	sourceId: bigint("source_id", { mode: "number" }).primaryKey().notNull(),
	sourceDatasetVersion: text("source_dataset_version"),
});

export const wsibRegistryCohortBak20261022T2045Z = pgTable("wsib_registry_cohort_bak_20261022t2045z", {
	id: integer().primaryKey().notNull(),
	matchConfidence: numeric("match_confidence", { precision: 3, scale:  2 }),
});

export const parcelsCohortBak20261022T2048Z = pgTable("parcels_cohort_bak_20261022t2048z", {
	id: integer().primaryKey().notNull(),
	centroidLat: numeric("centroid_lat", { precision: 10, scale:  7 }),
});

export const permitParcelsCohortBak20261022T2049Z = pgTable("permit_parcels_cohort_bak_20261022t2049z", {
	id: integer().primaryKey().notNull(),
	confidence: numeric({ precision: 3, scale:  2 }),
});

export const parcelsCohortBak20261022T2050Z = pgTable("parcels_cohort_bak_20261022t2050z", {
	id: integer().primaryKey().notNull(),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
});

export const parcelAddressPointsCohortBak20261021T1318Z = pgTable("parcel_address_points_cohort_bak_20261021t1318z", {
	parcelId: integer("parcel_id").notNull(),
	addressPointId: integer("address_point_id").notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	primaryKey({ columns: [table.parcelId, table.addressPointId], name: "parcel_address_points_cohort_bak_20261021t1318z_pkey"}),
]);

export const parcelAddressPointsCohortBak20261022T2324Z = pgTable("parcel_address_points_cohort_bak_20261022t2324z", {
	parcelId: integer("parcel_id").notNull(),
	addressPointId: integer("address_point_id").notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	primaryKey({ columns: [table.parcelId, table.addressPointId], name: "parcel_address_points_cohort_bak_20261022t2324z_pkey"}),
]);

export const parcelAddressPointsCohortBak20261018T1204Z = pgTable("parcel_address_points_cohort_bak_20261018t1204z", {
	parcelId: integer("parcel_id").notNull(),
	addressPointId: integer("address_point_id").notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	primaryKey({ columns: [table.parcelId, table.addressPointId], name: "parcel_address_points_cohort_bak_20261018t1204z_pkey"}),
]);

export const parcelAddressPointsCohortBak20261019T1206Z = pgTable("parcel_address_points_cohort_bak_20261019t1206z", {
	parcelId: integer("parcel_id").notNull(),
	addressPointId: integer("address_point_id").notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	primaryKey({ columns: [table.parcelId, table.addressPointId], name: "parcel_address_points_cohort_bak_20261019t1206z_pkey"}),
]);

export const parcelAddressPoints = pgTable("parcel_address_points", {
	parcelId: integer("parcel_id").notNull(),
	addressPointId: integer("address_point_id").notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_parcel_address_points_address_point_id").using("btree", table.addressPointId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.addressPointId],
			foreignColumns: [addressPoints.addressPointId],
			name: "fk_parcel_address_points_address_point"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.parcelId],
			foreignColumns: [parcels.id],
			name: "fk_parcel_address_points_parcel"
		}).onDelete("cascade"),
	primaryKey({ columns: [table.parcelId, table.addressPointId], name: "parcel_address_points_pkey"}),
]);

export const tradeProducts = pgTable("trade_products", {
	tradeId: integer("trade_id").notNull(),
	productId: integer("product_id").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_trade_products_product").using("btree", table.productId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.productId],
			foreignColumns: [productGroups.id],
			name: "trade_products_product_id_fkey"
		}),
	foreignKey({
			columns: [table.tradeId],
			foreignColumns: [trades.id],
			name: "trade_products_trade_id_fkey"
		}),
	primaryKey({ columns: [table.tradeId, table.productId], name: "trade_products_pkey"}),
]);

export const supplierTrades = pgTable("supplier_trades", {
	supplierId: integer("supplier_id").notNull(),
	tradeId: integer("trade_id").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.supplierId],
			foreignColumns: [suppliers.id],
			name: "supplier_trades_supplier_id_fkey"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.tradeId],
			foreignColumns: [trades.id],
			name: "supplier_trades_trade_id_fkey"
		}).onDelete("cascade"),
	primaryKey({ columns: [table.supplierId, table.tradeId], name: "supplier_trades_pkey"}),
]);

export const supplierProducts = pgTable("supplier_products", {
	supplierId: integer("supplier_id").notNull(),
	productId: integer("product_id").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_supplier_products_product").using("btree", table.productId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.productId],
			foreignColumns: [productGroups.id],
			name: "supplier_products_product_id_fkey"
		}),
	foreignKey({
			columns: [table.supplierId],
			foreignColumns: [suppliers.id],
			name: "supplier_products_supplier_id_fkey"
		}),
	primaryKey({ columns: [table.supplierId, table.productId], name: "supplier_products_pkey"}),
]);

export const universalStreamTradeSignals = pgTable("universal_stream_trade_signals", {
	seq: integer().notNull(),
	tradeSlug: varchar("trade_slug", { length: 50 }).notNull(),
	signalType: varchar("signal_type", { length: 20 }).notNull(),
}, (table) => [
	index("idx_universal_stream_trade_signals_seq_signal").using("btree", table.seq.asc().nullsLast().op("int4_ops"), table.signalType.asc().nullsLast().op("text_ops")),
	index("idx_universal_stream_trade_signals_trade").using("btree", table.tradeSlug.asc().nullsLast().op("text_ops"), table.signalType.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.seq],
			foreignColumns: [universalStreamCatalog.seq],
			name: "universal_stream_trade_signals_seq_fkey"
		}),
	foreignKey({
			columns: [table.tradeSlug],
			foreignColumns: [trades.slug],
			name: "universal_stream_trade_signals_trade_slug_fkey"
		}),
	primaryKey({ columns: [table.seq, table.tradeSlug, table.signalType], name: "universal_stream_trade_signals_pkey"}),
	check("universal_stream_trade_signals_signal_type_check", sql`(signal_type)::text = ANY (ARRAY[('bid'::character varying)::text, ('work'::character varying)::text, ('fallback'::character varying)::text, ('last_minute'::character varying)::text])`),
]);

export const parcelAddressPointsCohortBak20261022T2047Z = pgTable("parcel_address_points_cohort_bak_20261022t2047z", {
	parcelId: integer("parcel_id").notNull(),
	addressPointId: integer("address_point_id").notNull(),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	primaryKey({ columns: [table.parcelId, table.addressPointId], name: "parcel_address_points_cohort_bak_20261022t2047z_pkey"}),
]);

export const leadViewEvents = pgTable("lead_view_events", {
	userId: uuid("user_id").notNull(),
	permitNum: text("permit_num").notNull(),
	revisionNum: text("revision_num").notNull(),
	viewedAt: timestamp("viewed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_lead_view_events_user"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [userProfiles.userId],
			name: "fk_lve_user"
		}).onDelete("cascade"),
	primaryKey({ columns: [table.userId, table.permitNum, table.revisionNum], name: "lead_view_events_pkey"}),
	pgPolicy("lead_view_events_insert_own", { as: "permissive", for: "insert", to: ["public"], withCheck: sql`(auth.uid() = user_id)`  }),
	pgPolicy("lead_view_events_select_own", { as: "permissive", for: "select", to: ["public"] }),
]);

export const scopeIntensityMatrix = pgTable("scope_intensity_matrix", {
	permitType: varchar("permit_type", { length: 100 }).notNull(),
	structureType: varchar("structure_type", { length: 100 }).notNull(),
	gfaAllocationPercentage: numeric("gfa_allocation_percentage", { precision: 5, scale:  4 }).notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	primaryKey({ columns: [table.permitType, table.structureType], name: "scope_intensity_matrix_pkey"}),
	check("scope_intensity_matrix_alloc_chk", sql`(gfa_allocation_percentage > (0)::numeric) AND (gfa_allocation_percentage <= (1)::numeric)`),
	check("scope_intensity_matrix_gfa_allocation_percentage_check", sql`(gfa_allocation_percentage > (0)::numeric) AND (gfa_allocation_percentage <= 1.0000)`),
]);

export const enrichParcelsPass3Scope = pgTable("enrich_parcels_pass3_scope", {
	runId: integer("run_id").notNull(),
	parcelId: integer("parcel_id").notNull(),
	consumedAt: timestamp("consumed_at", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_pass3_scope_parcel_unconsumed").using("btree", table.parcelId.asc().nullsLast().op("int4_ops")).where(sql`(consumed_at IS NULL)`),
	index("idx_pass3_scope_unconsumed").using("btree", table.runId.asc().nullsLast().op("int4_ops")).where(sql`(consumed_at IS NULL)`),
	primaryKey({ columns: [table.runId, table.parcelId], name: "enrich_parcels_pass3_scope_pkey"}),
]);

export const leadParcelsCohortBak20261021T1334Z = pgTable("lead_parcels_cohort_bak_20261021t1334z", {
	leadId: text("lead_id").notNull(),
	parcelId: integer("parcel_id").notNull(),
	matchType: varchar("match_type", { length: 20 }),
	confidence: numeric({ precision: 3, scale:  2 }),
	matchedAt: timestamp("matched_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	primaryKey({ columns: [table.leadId, table.parcelId], name: "lead_parcels_cohort_bak_20261021t1334z_pkey"}),
]);

export const userTrackedLots = pgTable("user_tracked_lots", {
	userId: uuid("user_id").notNull(),
	parcelId: varchar("parcel_id", { length: 20 }).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	jurisdiction: text().default('Toronto, ON').notNull(),
	favouriteScenarioKey: text("favourite_scenario_key"),
	savedConceptAssetId: uuid("saved_concept_asset_id"),
}, (table) => [
	index("idx_user_tracked_lots_parcel").using("btree", table.parcelId.asc().nullsLast().op("text_ops")),
	index("idx_user_tracked_lots_user_created").using("btree", table.userId.asc().nullsLast().op("timestamptz_ops"), table.createdAt.desc().nullsFirst().op("timestamptz_ops")),
	foreignKey({
			columns: [table.parcelId],
			foreignColumns: [parcels.parcelId],
			name: "user_tracked_lots_parcel_id_fkey"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.savedConceptAssetId],
			foreignColumns: [mediaAssets.assetId],
			name: "user_tracked_lots_saved_concept_asset_id_fkey"
		}).onDelete("set null"),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "user_tracked_lots_user_id_fkey"
		}).onDelete("cascade"),
	primaryKey({ columns: [table.userId, table.parcelId], name: "user_tracked_lots_pkey"}),
]);

export const leadParcels = pgTable("lead_parcels", {
	leadId: text("lead_id").notNull(),
	parcelId: integer("parcel_id").notNull(),
	matchType: varchar("match_type", { length: 20 }).notNull(),
	confidence: numeric({ precision: 3, scale:  2 }).notNull(),
	matchedAt: timestamp("matched_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_lead_parcels_lead").using("btree", table.leadId.asc().nullsLast().op("text_ops")),
	index("idx_lead_parcels_parcel").using("btree", table.parcelId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.parcelId],
			foreignColumns: [parcels.id],
			name: "lead_parcels_parcel_id_fkey"
		}),
	primaryKey({ columns: [table.leadId, table.parcelId], name: "lead_parcels_pkey"}),
	check("lead_parcels_confidence_check", sql`(confidence >= (0)::numeric) AND (confidence <= (1)::numeric)`),
	check("lead_parcels_lead_id_check", sql`lead_id ~ '^(permit|coa):.+$'::text`),
]);

export const leadParcelsCohortBak20261020T1827Z = pgTable("lead_parcels_cohort_bak_20261020t1827z", {
	leadId: text("lead_id").notNull(),
	parcelId: integer("parcel_id").notNull(),
	matchType: varchar("match_type", { length: 20 }),
	confidence: numeric({ precision: 3, scale:  2 }),
	matchedAt: timestamp("matched_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	primaryKey({ columns: [table.leadId, table.parcelId], name: "lead_parcels_cohort_bak_20261020t1827z_pkey"}),
]);

export const leadParcelsCohortBak20261022T2342Z = pgTable("lead_parcels_cohort_bak_20261022t2342z", {
	leadId: text("lead_id").notNull(),
	parcelId: integer("parcel_id").notNull(),
	matchType: varchar("match_type", { length: 20 }),
	confidence: numeric({ precision: 3, scale:  2 }),
	matchedAt: timestamp("matched_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	primaryKey({ columns: [table.leadId, table.parcelId], name: "lead_parcels_cohort_bak_20261022t2342z_pkey"}),
]);

export const leadParcelsCohortBak20261020T2102Z = pgTable("lead_parcels_cohort_bak_20261020t2102z", {
	leadId: text("lead_id").notNull(),
	parcelId: integer("parcel_id").notNull(),
	matchType: varchar("match_type", { length: 20 }),
	confidence: numeric({ precision: 3, scale:  2 }),
	matchedAt: timestamp("matched_at", { withTimezone: true, mode: 'string' }),
}, (table) => [
	primaryKey({ columns: [table.leadId, table.parcelId], name: "lead_parcels_cohort_bak_20261020t2102z_pkey"}),
]);

export const permitScrapeOutcomeRollup = pgTable("permit_scrape_outcome_rollup", {
	permitNum: varchar("permit_num", { length: 30 }).notNull(),
	outcome: text().notNull(),
	transport: text().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	occurrences: bigint({ mode: "number" }).default(0).notNull(),
	firstAt: timestamp("first_at", { withTimezone: true, mode: 'string' }).notNull(),
	lastAt: timestamp("last_at", { withTimezone: true, mode: 'string' }).notNull(),
}, (table) => [
	primaryKey({ columns: [table.permitNum, table.outcome, table.transport], name: "permit_scrape_outcome_rollup_pkey"}),
]);

export const permitProducts = pgTable("permit_products", {
	permitNum: varchar("permit_num", { length: 30 }).notNull(),
	revisionNum: varchar("revision_num", { length: 10 }).notNull(),
	productId: integer("product_id").notNull(),
	productSlug: varchar("product_slug", { length: 50 }).notNull(),
	productName: varchar("product_name", { length: 100 }).notNull(),
	confidence: numeric({ precision: 3, scale:  2 }).default('0.75').notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_permit_products_product").using("btree", table.productId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.permitNum, table.revisionNum],
			foreignColumns: [permits.permitNum, permits.revisionNum],
			name: "fk_permit_products_permits"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.productId],
			foreignColumns: [productGroups.id],
			name: "permit_products_product_id_fkey"
		}),
	primaryKey({ columns: [table.permitNum, table.revisionNum, table.productId], name: "permit_products_pkey"}),
]);

export const entitlements = pgTable("entitlements", {
	userId: uuid("user_id").notNull(),
	product: text().notNull(),
	status: text().notNull(),
	stripeSubscriptionId: text("stripe_subscription_id"),
	currentPeriodEnd: timestamp("current_period_end", { withTimezone: true, mode: 'string' }),
	trialStartedAt: timestamp("trial_started_at", { withTimezone: true, mode: 'string' }),
	lastStripeEventAt: timestamp("last_stripe_event_at", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("idx_entitlements_stripe_subscription").using("btree", table.stripeSubscriptionId.asc().nullsLast().op("text_ops")).where(sql`(stripe_subscription_id IS NOT NULL)`),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "entitlements_user_id_fkey"
		}).onDelete("cascade"),
	primaryKey({ columns: [table.userId, table.product], name: "entitlements_pkey"}),
	pgPolicy("entitlements_select_own", { as: "permissive", for: "select", to: ["public"], using: sql`(auth.uid() = user_id)` }),
	check("chk_entitlements_product", sql`product = ANY (ARRAY['lead_gen'::text, 'flight_center'::text, 'parcel_tool'::text, 'agent_reports'::text])`),
	check("chk_entitlements_status", sql`status = ANY (ARRAY['trial'::text, 'active'::text, 'past_due'::text, 'expired'::text, 'cancelled_pending_deletion'::text, 'admin_managed'::text])`),
]);

export const usageEvents = pgTable("usage_events", {
	eventId: uuid("event_id").defaultRandom().primaryKey().notNull(),
	userId: uuid("user_id"),
	sessionId: text("session_id"),
	product: text().notNull(),
	event: text().notNull(),
	subjectKind: text("subject_kind").notNull(),
	subjectKey: text("subject_key").notNull(),
	occurredAt: timestamp("occurred_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	meta: jsonb().default({}).notNull(),
}, (table) => [
	index("idx_usage_events_quota").using("btree", table.userId.asc().nullsLast().op("text_ops"), table.product.asc().nullsLast().op("uuid_ops"), table.event.asc().nullsLast().op("timestamptz_ops"), table.subjectKind.asc().nullsLast().op("timestamptz_ops"), table.occurredAt.asc().nullsLast().op("uuid_ops")),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "usage_events_user_id_fkey"
		}).onDelete("cascade"),
	pgPolicy("usage_events_select_own", { as: "permissive", for: "select", to: ["public"], using: sql`(auth.uid() = user_id)` }),
	check("chk_usage_events_event", sql`event = ANY (ARRAY['property_view'::text, 'pdf_send'::text, 'offer_impression'::text, 'offer_click'::text, 'export'::text, 'parcel_id_translated'::text])`),
	check("chk_usage_events_principal", sql`(user_id IS NULL) <> (session_id IS NULL)`),
	check("chk_usage_events_product", sql`product = ANY (ARRAY['lead_gen'::text, 'flight_center'::text, 'parcel_tool'::text, 'agent_reports'::text])`),
	check("chk_usage_events_subject_kind", sql`subject_kind = ANY (ARRAY['parcel_ref'::text, 'parcel_pk'::text, 'permit_rev'::text, 'offer_id'::text])`),
]);

export const parcelAbutments = pgTable("parcel_abutments", {
	parcelId: integer("parcel_id").notNull(),
	neighbourId: integer("neighbour_id").notNull(),
	sharedLenM: numeric("shared_len_m", { precision: 10, scale:  2 }).notNull(),
	sameFrontageStreet: boolean("same_frontage_street"),
	neighbourResidential: boolean("neighbour_residential").notNull(),
	neighbourBuildingId: integer("neighbour_building_id"),
	bldgToSubjectM: numeric("bldg_to_subject_m", { precision: 10, scale:  2 }),
	frontSetbackEstM: numeric("front_setback_est_m", { precision: 10, scale:  2 }),
	estStatus: text("est_status").notNull(),
	linkedAt: timestamp("linked_at", { withTimezone: true, mode: 'string' }).notNull(),
}, (table) => [
	index("idx_parcel_abutments_neighbour").using("btree", table.neighbourId.asc().nullsLast().op("int4_ops")),
	foreignKey({
			columns: [table.neighbourId],
			foreignColumns: [parcels.id],
			name: "parcel_abutments_neighbour_id_fkey"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.parcelId],
			foreignColumns: [parcels.id],
			name: "parcel_abutments_parcel_id_fkey"
		}).onDelete("cascade"),
	primaryKey({ columns: [table.parcelId, table.neighbourId], name: "parcel_abutments_pkey"}),
	check("parcel_abutments_bldg_to_subject_m_check", sql`(bldg_to_subject_m IS NULL) OR (bldg_to_subject_m >= (0)::numeric)`),
	check("parcel_abutments_building_status", sql`(est_status = 'no_building'::text) OR (neighbour_building_id IS NOT NULL)`),
	check("parcel_abutments_est_status_check", sql`est_status = ANY (ARRAY['estimated'::text, 'no_building'::text, 'no_frontage_street'::text, 'street_not_found'::text, 'estimate_negative'::text, 'estimate_out_of_bounds'::text])`),
	check("parcel_abutments_estimate_iff_estimated", sql`(est_status = 'estimated'::text) = (front_setback_est_m IS NOT NULL)`),
	check("parcel_abutments_no_self", sql`parcel_id <> neighbour_id`),
	check("parcel_abutments_shared_len_m_check", sql`shared_len_m >= (0)::numeric`),
]);

export const tradeForecasts = pgTable("trade_forecasts", {
	permitNum: varchar("permit_num", { length: 30 }),
	revisionNum: varchar("revision_num", { length: 10 }),
	tradeSlug: varchar("trade_slug", { length: 50 }).notNull(),
	predictedStart: date("predicted_start"),
	confidence: varchar({ length: 10 }).default('low').notNull(),
	urgency: varchar({ length: 20 }).default('unknown').notNull(),
	calibrationMethod: varchar("calibration_method", { length: 30 }),
	sampleSize: integer("sample_size"),
	medianDays: integer("median_days"),
	p25Days: integer("p25_days"),
	p75Days: integer("p75_days"),
	computedAt: timestamp("computed_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	opportunityScore: integer("opportunity_score"),
	targetWindow: varchar("target_window", { length: 20 }),
	leadId: text("lead_id").notNull(),
}, (table) => [
	index("idx_trade_forecasts_trade_start").using("btree", table.tradeSlug.asc().nullsLast().op("date_ops"), table.predictedStart.asc().nullsLast().op("date_ops")).where(sql`(predicted_start IS NOT NULL)`),
	index("idx_trade_forecasts_trade_urgency").using("btree", table.tradeSlug.asc().nullsLast().op("text_ops"), table.urgency.asc().nullsLast().op("text_ops")),
	primaryKey({ columns: [table.tradeSlug, table.leadId], name: "trade_forecasts_pkey"}),
	check("chk_forecast_confidence", sql`(confidence)::text = ANY (ARRAY[('low'::character varying)::text, ('medium'::character varying)::text, ('high'::character varying)::text])`),
	check("chk_forecast_urgency", sql`(urgency)::text = ANY (ARRAY[('unknown'::character varying)::text, ('on_time'::character varying)::text, ('upcoming'::character varying)::text, ('imminent'::character varying)::text, ('delayed'::character varying)::text, ('overdue'::character varying)::text, ('expired'::character varying)::text])`),
	check("chk_opportunity_score", sql`(opportunity_score >= 0) AND (opportunity_score <= 100)`),
	check("chk_target_window", sql`(target_window IS NULL) OR ((target_window)::text = ANY (ARRAY[('bid'::character varying)::text, ('work'::character varying)::text]))`),
	check("chk_trade_forecasts_lead_id_format", sql`(lead_id IS NULL) OR (lead_id ~ '^(permit|coa):.+$'::text)`),
]);

export const permits = pgTable("permits", {
	permitNum: varchar("permit_num", { length: 30 }).notNull(),
	revisionNum: varchar("revision_num", { length: 10 }).notNull(),
	permitType: varchar("permit_type", { length: 100 }),
	structureType: varchar("structure_type", { length: 100 }),
	work: varchar({ length: 200 }),
	streetNum: varchar("street_num", { length: 20 }),
	streetName: varchar("street_name", { length: 200 }),
	streetType: varchar("street_type", { length: 20 }),
	streetDirection: varchar("street_direction", { length: 10 }),
	city: varchar({ length: 100 }),
	postal: varchar({ length: 10 }),
	geoId: varchar("geo_id", { length: 30 }),
	buildingType: varchar("building_type", { length: 100 }),
	category: varchar({ length: 100 }),
	applicationDate: date("application_date"),
	issuedDate: date("issued_date"),
	completedDate: date("completed_date"),
	status: varchar({ length: 50 }),
	description: text(),
	estConstCost: numeric("est_const_cost", { precision: 15, scale:  2 }),
	builderName: varchar("builder_name", { length: 500 }),
	owner: varchar({ length: 500 }),
	dwellingUnitsCreated: integer("dwelling_units_created"),
	dwellingUnitsLost: integer("dwelling_units_lost"),
	ward: varchar({ length: 20 }),
	councilDistrict: varchar("council_district", { length: 50 }),
	currentUse: varchar("current_use", { length: 200 }),
	proposedUse: varchar("proposed_use", { length: 200 }),
	housingUnits: integer("housing_units"),
	storeys: integer(),
	latitude: numeric({ precision: 10, scale:  7 }),
	longitude: numeric({ precision: 10, scale:  7 }),
	geocodedAt: timestamp("geocoded_at", { withTimezone: true, mode: 'string' }),
	dataHash: varchar("data_hash", { length: 64 }),
	firstSeenAt: timestamp("first_seen_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	lastSeenAt: timestamp("last_seen_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	rawJson: jsonb("raw_json"),
	neighbourhoodId: integer("neighbourhood_id"),
	projectType: varchar("project_type", { length: 20 }),
	scopeTags: text("scope_tags").array(),
	scopeClassifiedAt: timestamp("scope_classified_at", { withTimezone: true, mode: 'string' }),
	scopeSource: varchar("scope_source", { length: 20 }).default('classified'),
	enrichedStatus: varchar("enriched_status", { length: 30 }).default(sql`NULL`),
	streetNameNormalized: varchar("street_name_normalized"),
	lastScrapedAt: timestamp("last_scraped_at", { withTimezone: true, mode: 'string' }),
	tradeClassifiedAt: timestamp("trade_classified_at", { withTimezone: true, mode: 'string' }),
	parcelLinkedAt: timestamp("parcel_linked_at", { withTimezone: true, mode: 'string' }),
	location: geometry({ type: "point", srid: 4326 }),
	photoUrl: text("photo_url"),
	lifecyclePhase: varchar("lifecycle_phase", { length: 10 }).default(sql`NULL`),
	lifecycleStalled: boolean("lifecycle_stalled").default(false).notNull(),
	lifecycleClassifiedAt: timestamp("lifecycle_classified_at", { withTimezone: true, mode: 'string' }),
	phaseStartedAt: timestamp("phase_started_at", { withTimezone: true, mode: 'string' }),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	leadId: text("lead_id"),
	linkedCoaApplicationNumber: varchar("linked_coa_application_number", { length: 50 }),
	lifecycleSeq: integer("lifecycle_seq"),
	lifecycleGroup: varchar("lifecycle_group", { length: 10 }),
	lifecycleBlock: varchar("lifecycle_block", { length: 10 }),
	lifecycleStage: varchar("lifecycle_stage", { length: 5 }),
	bidValue: numeric("bid_value", { precision: 3, scale:  2 }),
	matchedStatus: text("matched_status"),
	matchedRule: smallint("matched_rule"),
	unmappedStatus: boolean("unmapped_status").default(false).notNull(),
	zoningClass: text("zoning_class"),
	bylawMaxCoveragePct: numeric("bylaw_max_coverage_pct", { precision: 5, scale:  2 }),
	bylawMaxFsi: numeric("bylaw_max_fsi", { precision: 6, scale:  3 }),
	bylawMaxHeightM: numeric("bylaw_max_height_m", { precision: 8, scale:  2 }),
	exceptionNumber: integer("exception_number"),
	applicableBylaws: jsonb("applicable_bylaws"),
	overlaySummary: jsonb("overlay_summary"),
	zoningParcelCount: integer("zoning_parcel_count"),
	zoningDominantParcelId: integer("zoning_dominant_parcel_id"),
	zoningDominantParcelMethod: text("zoning_dominant_parcel_method"),
	zoningEnrichedAt: timestamp("zoning_enriched_at", { withTimezone: true, mode: 'string' }),
	isInRavineProtectionArea: boolean("is_in_ravine_protection_area").default(false).notNull(),
	ravineDistanceM: doublePrecision("ravine_distance_m"),
	isHeritageDesignated: boolean("is_heritage_designated").default(false).notNull(),
	heritageDesignationType: text("heritage_designation_type"),
	heritageDesignationDate: date("heritage_designation_date"),
	isCornerLot: boolean("is_corner_lot").default(false).notNull(),
	isThroughLot: boolean("is_through_lot").default(false).notNull(),
	primaryFrontageStreetName: text("primary_frontage_street_name"),
	lotSizeSqm: numeric("lot_size_sqm", { precision: 12, scale:  2 }),
	frontageM: numeric("frontage_m", { precision: 8, scale:  2 }),
	depthM: numeric("depth_m", { precision: 8, scale:  2 }),
	lotSizeConfidence: text("lot_size_confidence"),
	lotSizeBasis: text("lot_size_basis"),
	maxBuildSetbackBasis: text("max_build_setback_basis"),
	maxBuildableFootprintSqm: numeric("max_buildable_footprint_sqm", { precision: 12, scale:  2 }),
	maxBuildWidthM: numeric("max_build_width_m", { precision: 8, scale:  2 }),
	maxBuildLengthM: numeric("max_build_length_m", { precision: 8, scale:  2 }),
	maxBuildHeightM: numeric("max_build_height_m", { precision: 8, scale:  2 }),
	maxBuildStories: integer("max_build_stories"),
	maxBuildBasis: text("max_build_basis"),
	maxBuildableGfaSqm: numeric("max_buildable_gfa_sqm", { precision: 12, scale:  2 }),
	maxBuildableGfaBasis: text("max_buildable_gfa_basis"),
	maxBuildConfidence: text("max_build_confidence"),
	maxGardenSuiteGfaSqm: numeric("max_garden_suite_gfa_sqm", { precision: 8, scale:  2 }),
	gardenSuiteFits: boolean("garden_suite_fits").default(false).notNull(),
	envelopeConstrained: boolean("envelope_constrained").default(false).notNull(),
	envelopeConstraintReason: text("envelope_constraint_reason"),
	imageryRoofFootprintSqm: numeric("imagery_roof_footprint_sqm", { precision: 12, scale:  2 }),
	existingStories: integer("existing_stories"),
	existingHeightM: numeric("existing_height_m", { precision: 8, scale:  2 }),
	imageryRoofGfaSqm: numeric("imagery_roof_gfa_sqm", { precision: 12, scale:  2 }),
	existingWidthM: numeric("existing_width_m", { precision: 8, scale:  2 }),
	existingLengthM: numeric("existing_length_m", { precision: 8, scale:  2 }),
	existingStructureConfidence: text("existing_structure_confidence"),
	existingOtherStructuresCount: integer("existing_other_structures_count"),
	existingOtherStructuresSqm: numeric("existing_other_structures_sqm", { precision: 12, scale:  2 }),
	existingGreenspaceSqm: numeric("existing_greenspace_sqm", { precision: 12, scale:  2 }),
	maxNewbuildCoaGfaSqm: numeric("max_newbuild_coa_gfa_sqm", { precision: 12, scale:  2 }),
	curBasementGfaSqm: numeric("cur_basement_gfa_sqm", { precision: 12, scale:  2 }),
	curStoreyGfaSqm: numeric("cur_storey_gfa_sqm", { precision: 12, scale:  2 }),
	curInteriorRenoGfaSqm: numeric("cur_interior_reno_gfa_sqm", { precision: 12, scale:  2 }),
	curEstKitchenGfaSqm: numeric("cur_est_kitchen_gfa_sqm", { precision: 12, scale:  2 }),
	curEstBathGfaSqm: numeric("cur_est_bath_gfa_sqm", { precision: 12, scale:  2 }),
	maxBuildStoriesBasis: text("max_build_stories_basis"),
	abutsLaneway: boolean("abuts_laneway").default(false).notNull(),
	maxGarageGfaSqm: numeric("max_garage_gfa_sqm", { precision: 12, scale:  2 }),
	garageCapacityCars: integer("garage_capacity_cars"),
	garageConstraintReason: text("garage_constraint_reason"),
	garagePermission: text("garage_permission"),
	maxLanewaySuiteGfaSqm: numeric("max_laneway_suite_gfa_sqm", { precision: 12, scale:  2 }),
	maxRearSuiteGfaSqm: numeric("max_rear_suite_gfa_sqm", { precision: 12, scale:  2 }),
	rearSuiteType: text("rear_suite_type"),
	rearSuitePermission: text("rear_suite_permission"),
	curFloorGfaSqm: numeric("cur_floor_gfa_sqm", { precision: 12, scale:  2 }),
	curPot2StoryGfaSqm: numeric("cur_pot_2story_gfa_sqm", { precision: 12, scale:  2 }),
	curPot3StoryGfaSqm: numeric("cur_pot_3story_gfa_sqm", { precision: 12, scale:  2 }),
	curGfaRangeBasis: text("cur_gfa_range_basis"),
	existingDataQualityFlag: text("existing_data_quality_flag"),
	maxBuildStoriesAggressive: integer("max_build_stories_aggressive"),
	marketExceedsBylaw: boolean("market_exceeds_bylaw").default(false).notNull(),
	neighbourhoodCostPremium: numeric("neighbourhood_cost_premium", { precision: 4, scale:  2 }),
	residentialSqm: numeric("residential_sqm"),
	interiorAlterationsSqm: numeric("interior_alterations_sqm"),
	assemblySqm: numeric("assembly_sqm"),
	institutionalSqm: numeric("institutional_sqm"),
	mercantileSqm: numeric("mercantile_sqm"),
	industrialSqm: numeric("industrial_sqm"),
	businessPersonalServicesSqm: numeric("business_personal_services_sqm"),
	optAorStoreys: integer("opt_aor_storeys"),
	optAorGfaSqm: numeric("opt_aor_gfa_sqm"),
	optAorUnits: integer("opt_aor_units"),
	optCoaStoreys: integer("opt_coa_storeys"),
	optCoaGfaSqm: numeric("opt_coa_gfa_sqm"),
	optSuiteType: text("opt_suite_type"),
	optSuiteFitsFull: boolean("opt_suite_fits_full"),
	optBindingConstraint: text("opt_binding_constraint"),
	optConfigConfidence: text("opt_config_confidence"),
	compCount: integer("comp_count"),
	compDominantBuild: text("comp_dominant_build"),
	compBuildRatioP50: numeric("comp_build_ratio_p50"),
	compFsiP50: numeric("comp_fsi_p50"),
	costFbTotal: numeric("cost_fb_total", { precision: 12, scale:  2 }),
	costCoaTotal: numeric("cost_coa_total", { precision: 12, scale:  2 }),
	costSolarTotal: numeric("cost_solar_total", { precision: 12, scale:  2 }),
	costGardenSuiteTotal: numeric("cost_garden_suite_total", { precision: 12, scale:  2 }),
	costLanewaySuiteTotal: numeric("cost_laneway_suite_total", { precision: 12, scale:  2 }),
	costGarageTotal: numeric("cost_garage_total", { precision: 12, scale:  2 }),
	costGutTotal: numeric("cost_gut_total", { precision: 12, scale:  2 }),
	costAdditionTotal: numeric("cost_addition_total", { precision: 12, scale:  2 }),
	costKitchenPerSqm: numeric("cost_kitchen_per_sqm", { precision: 10, scale:  2 }),
	costBathPerSqm: numeric("cost_bath_per_sqm", { precision: 10, scale:  2 }),
	costBasementPerSqm: numeric("cost_basement_per_sqm", { precision: 10, scale:  2 }),
	costBasementUnderpinPerSqm: numeric("cost_basement_underpin_per_sqm", { precision: 10, scale:  2 }),
	maxBuildFsi: numeric("max_build_fsi", { precision: 6, scale:  3 }),
	coaFsi: numeric("coa_fsi", { precision: 6, scale:  3 }),
	realizedFsiP90: numeric("realized_fsi_p90", { precision: 6, scale:  3 }),
}, (table) => [
	index("idx_permits_addr_normalized").using("btree", table.streetNum.asc().nullsLast().op("text_ops"), table.streetNameNormalized.asc().nullsLast().op("text_ops")).where(sql`(street_name_normalized IS NOT NULL)`),
	index("idx_permits_address_trgm").using("gin", sql`TRIM(BOTH FROM (((COALESCE(street_num, ''::character varying)):`),
	index("idx_permits_application_date").using("btree", table.applicationDate.asc().nullsLast().op("date_ops")),
	index("idx_permits_builder_name").using("btree", table.builderName.asc().nullsLast().op("text_ops")),
	index("idx_permits_data_hash").using("btree", table.dataHash.asc().nullsLast().op("text_ops")),
	index("idx_permits_description_fts").using("gin", sql`to_tsvector('english'::regconfig, COALESCE(description, ''::tex`),
	index("idx_permits_enriched_active").using("btree", table.permitNum.asc().nullsLast().op("text_ops")).where(sql`((enriched_status)::text = 'Active Inspection'::text)`),
	index("idx_permits_enriched_status_scrape").using("btree", table.issuedDate.desc().nullsFirst().op("date_ops")).where(sql`((enriched_status IS NULL) OR ((enriched_status)::text = ANY (ARRAY[('Permit Issued'::character varying)::text, ('Active Inspection'::character varying)::text, ('Not Passed'::character varying)::text])))`),
	index("idx_permits_est_const_cost").using("btree", table.estConstCost.asc().nullsLast().op("numeric_ops")),
	index("idx_permits_issued_date").using("btree", table.issuedDate.asc().nullsLast().op("date_ops")),
	index("idx_permits_last_scraped_at").using("btree", table.lastScrapedAt.asc().nullsLast().op("timestamptz_ops")).where(sql`(last_scraped_at IS NOT NULL)`),
	index("idx_permits_lead_id").using("btree", table.leadId.asc().nullsLast().op("text_ops")),
	index("idx_permits_lifecycle_dirty").using("btree", table.permitNum.asc().nullsLast().op("text_ops")).where(sql`(lifecycle_classified_at IS NULL)`),
	index("idx_permits_lifecycle_phase").using("btree", table.lifecyclePhase.asc().nullsLast().op("text_ops")).where(sql`(lifecycle_phase IS NOT NULL)`),
	index("idx_permits_lifecycle_seq").using("btree", table.lifecycleSeq.asc().nullsLast().op("int4_ops")).where(sql`(lifecycle_seq IS NOT NULL)`),
	index("idx_permits_linked_coa").using("btree", table.linkedCoaApplicationNumber.asc().nullsLast().op("text_ops")).where(sql`(linked_coa_application_number IS NOT NULL)`),
	index("idx_permits_location_geography_gist").using("gist", sql`((location)::geography)`),
	index("idx_permits_location_gist").using("gist", table.location.asc().nullsLast().op("gist_geometry_ops_2d")),
	index("idx_permits_needs_geocode").using("btree", table.permitNum.asc().nullsLast().op("text_ops"), table.revisionNum.asc().nullsLast().op("text_ops")).where(sql`(geocoded_at IS NULL)`),
	index("idx_permits_neighbourhood_id").using("btree", table.neighbourhoodId.asc().nullsLast().op("int4_ops")),
	index("idx_permits_permit_type").using("btree", table.permitType.asc().nullsLast().op("text_ops")),
	index("idx_permits_project_type").using("btree", table.projectType.asc().nullsLast().op("text_ops")).where(sql`(project_type IS NOT NULL)`),
	index("idx_permits_scope_tags").using("gin", table.scopeTags.asc().nullsLast().op("array_ops")).where(sql`(scope_tags IS NOT NULL)`),
	index("idx_permits_status").using("btree", table.status.asc().nullsLast().op("text_ops")),
	index("idx_permits_street_name_normalized").using("btree", table.streetNameNormalized.asc().nullsLast().op("text_ops")).where(sql`(street_name_normalized IS NOT NULL)`),
	index("idx_permits_unmapped_status").using("btree", table.unmappedStatus.asc().nullsLast().op("bool_ops")).where(sql`(unmapped_status = true)`),
	index("idx_permits_ward").using("btree", table.ward.asc().nullsLast().op("text_ops")),
	foreignKey({
			columns: [table.neighbourhoodId],
			foreignColumns: [neighbourhoods.id],
			name: "fk_permits_neighbourhoods"
		}).onDelete("set null"),
	primaryKey({ columns: [table.permitNum, table.revisionNum], name: "permits_pkey"}),
	check("chk_permits_bid_value_range", sql`(bid_value IS NULL) OR ((bid_value >= (0)::numeric) AND (bid_value <= (1)::numeric))`),
	check("chk_permits_lead_id_format", sql`(lead_id IS NULL) OR (lead_id ~ '^permit:.+$'::text)`),
	check("chk_permits_matched_rule_range", sql`(matched_rule IS NULL) OR ((matched_rule >= 0) AND (matched_rule <= 99))`),
	check("permits_heritage_designation_type_check", sql`(heritage_designation_type IS NULL) OR (heritage_designation_type = ANY (ARRAY['part_iv_individual'::text, 'part_v_hcd'::text]))`),
	check("permits_zoning_dom_method_chk", sql`zoning_dominant_parcel_method = 'max_area'::text`),
]);
export const addressPointsActive = pgView("address_points_active", {	addressPointId: integer("address_point_id"),
	latitude: numeric({ precision: 10, scale:  7 }),
	longitude: numeric({ precision: 10, scale:  7 }),
	addressNumber: text("address_number"),
	linearNameFull: text("linear_name_full"),
	addressFull: text("address_full"),
	loNum: integer("lo_num"),
	hiNum: integer("hi_num"),
	maintStage: text("maint_stage"),
	addressStatus: text("address_status"),
	addressClassDesc: text("address_class_desc"),
	classFamilyDesc: text("class_family_desc"),
	placeName: text("place_name"),
	addrNumNormalized: text("addr_num_normalized"),
	linearNameNormalized: text("linear_name_normalized"),
	geom: geometry({ type: "point", srid: 4326 }),
	retiredAt: timestamp("retired_at", { withTimezone: true, mode: 'string' }),
	streetTypeNormalized: text("street_type_normalized"),
}).as(sql`SELECT address_point_id, latitude, longitude, address_number, linear_name_full, address_full, lo_num, hi_num, maint_stage, address_status, address_class_desc, class_family_desc, place_name, addr_num_normalized, linear_name_normalized, geom, retired_at, street_type_normalized FROM address_points WHERE retired_at IS NULL`);

export const leadIdOrphanAudit = pgView("lead_id_orphan_audit", {	sourceTable: text("source_table"),
	leadId: text("lead_id"),
	sourceRowId: text("source_row_id"),
}).as(sql`SELECT 'lead_trades'::text AS source_table, lt.lead_id, lt.id::text AS source_row_id FROM lead_trades lt LEFT JOIN permits p ON lt.lead_id = p.lead_id LEFT JOIN coa_applications c ON lt.lead_id = c.lead_id WHERE p.lead_id IS NULL AND c.lead_id IS NULL UNION ALL SELECT 'lead_parcels'::text AS source_table, lp.lead_id, (lp.lead_id || '|'::text) || lp.parcel_id::text AS source_row_id FROM lead_parcels lp LEFT JOIN permits p ON lp.lead_id = p.lead_id LEFT JOIN coa_applications c ON lp.lead_id = c.lead_id WHERE p.lead_id IS NULL AND c.lead_id IS NULL UNION ALL SELECT 'lifecycle_transitions'::text AS source_table, lt.lead_id, lt.id::text AS source_row_id FROM lifecycle_transitions lt LEFT JOIN permits p ON lt.lead_id = p.lead_id LEFT JOIN coa_applications c ON lt.lead_id = c.lead_id WHERE p.lead_id IS NULL AND c.lead_id IS NULL UNION ALL SELECT 'lifecycle_status_history'::text AS source_table, lsh.lead_id, lsh.id::text AS source_row_id FROM lifecycle_status_history lsh LEFT JOIN permits p ON lsh.lead_id = p.lead_id LEFT JOIN coa_applications c ON lsh.lead_id = c.lead_id WHERE p.lead_id IS NULL AND c.lead_id IS NULL UNION ALL SELECT 'cost_estimates'::text AS source_table, ce.lead_id, COALESCE(ce.lead_id, (ce.permit_num::text || ':'::text) || ce.revision_num::text) AS source_row_id FROM cost_estimates ce LEFT JOIN permits p ON ce.lead_id = p.lead_id LEFT JOIN coa_applications c ON ce.lead_id = c.lead_id WHERE p.lead_id IS NULL AND c.lead_id IS NULL UNION ALL SELECT 'trade_forecasts'::text AS source_table, tf.lead_id, (((tf.permit_num::text || ':'::text) || tf.revision_num::text) || ':'::text) || tf.trade_slug::text AS source_row_id FROM trade_forecasts tf LEFT JOIN permits p ON tf.lead_id = p.lead_id LEFT JOIN coa_applications c ON tf.lead_id = c.lead_id WHERE p.lead_id IS NULL AND c.lead_id IS NULL UNION ALL SELECT 'tracked_projects'::text AS source_table, tp.lead_id, tp.id::text AS source_row_id FROM tracked_projects tp LEFT JOIN permits p ON tp.lead_id = p.lead_id LEFT JOIN coa_applications c ON tp.lead_id = c.lead_id WHERE p.lead_id IS NULL AND c.lead_id IS NULL UNION ALL SELECT 'lead_analytics'::text AS source_table, la.lead_id, la.lead_key AS source_row_id FROM lead_analytics la LEFT JOIN permits p ON la.lead_id = p.lead_id LEFT JOIN coa_applications c ON la.lead_id = c.lead_id WHERE p.lead_id IS NULL AND c.lead_id IS NULL`);

export const mvMonthlyPermitStats = pgMaterializedView("mv_monthly_permit_stats", {	month: date(),
	permitType: varchar("permit_type", { length: 100 }),
	permitCount: integer("permit_count"),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	totalValue: bigint("total_value", { mode: "number" }),
}).as(sql`SELECT date_trunc('month'::text, issued_date::timestamp with time zone)::date AS month, permit_type, count(*)::integer AS permit_count, COALESCE(sum(est_const_cost), 0::numeric)::bigint AS total_value FROM permits WHERE issued_date IS NOT NULL GROUP BY (date_trunc('month'::text, issued_date::timestamp with time zone)), permit_type`);

export const bylawResolutionResults = pgView("bylaw_resolution_results", {	parcelId: integer("parcel_id"),
	lotGate: text("lot_gate"),
	class: text(),
	structure: text(),
	target: text(),
	status: text(),
	valueKind: text("value_kind"),
	value: doublePrecision(),
	reason: text(),
	winnerUnitId: text("winner_unit_id"),
	winnerLayer: text("winner_layer"),
	evidenceKind: text("evidence_kind"),
	evidenceRef: text("evidence_ref"),
}).as(sql`SELECT l.parcel_id, l.lot_gate, c.class, p.structure, p.target, CASE r.code WHEN 0 THEN 'applies'::text WHEN 1 THEN 'applies'::text WHEN 2 THEN 'applies'::text WHEN 3 THEN 'not_applicable'::text WHEN 4 THEN 'not_evaluated'::text ELSE NULL::text END AS status, CASE r.code WHEN 0 THEN 'number'::text WHEN 1 THEN 'unlimited'::text WHEN 2 THEN 'unregulated'::text ELSE NULL::text END AS value_kind, r.num AS value, tr.text AS reason, u.unit_id AS winner_unit_id, u.layer AS winner_layer, CASE r.ek WHEN 0 THEN 'clause'::text WHEN 1 THEN 'absence'::text WHEN 2 THEN 'provincial'::text WHEN 3 THEN 'disapply'::text WHEN 4 THEN 'label_absent'::text ELSE NULL::text END AS evidence_kind, tf.text AS evidence_ref FROM bylaw_resolution_lots l CROSS JOIN ( VALUES (1,'principal'::text,'attic_counted_clearance_m'::text), (2,'principal'::text,'attic_qualifying_area_m2'::text), (3,'principal'::text,'attic_qualifying_clearance_m'::text), (4,'principal'::text,'attic_qualifying_share_pct'::text), (5,'principal'::text,'averaging_distance_m'::text), (6,'principal'::text,'bedrooms'::text), (7,'principal'::text,'building_depth_m'::text), (8,'principal'::text,'building_length_m'::text), (9,'principal'::text,'dwelling_units_max'::text), (10,'principal'::text,'element_width_pct'::text), (11,'principal'::text,'entrance_height_m'::text), (12,'principal'::text,'front_setback_fallback_m'::text), (13,'principal'::text,'front_setback_m'::text), (14,'principal'::text,'fsi'::text), (15,'principal'::text,'height_m'::text), (16,'principal'::text,'height_storeys'::text), (17,'principal'::text,'lane_centreline_setback_m'::text), (18,'principal'::text,'lot_coverage_pct'::text), (19,'principal'::text,'main_wall_front_rear_share_pct'::text), (20,'principal'::text,'main_wall_height_m'::text), (21,'principal'::text,'main_wall_side_share_pct'::text), (22,'principal'::text,'rear_setback_m'::text), (23,'principal'::text,'roof_slope_max'::text), (24,'principal'::text,'side_setback_m'::text), (25,'principal'::text,'side_setback_street_m'::text), (26,'principal'::text,'upper_storey_setback_m'::text), (27,'garden_suite'::text,'ancillary_coverage_pct'::text), (28,'garden_suite'::text,'building_length_m'::text), (29,'garden_suite'::text,'building_width_m'::text), (30,'garden_suite'::text,'gfa_m2'::text), (31,'garden_suite'::text,'height_m'::text), (32,'garden_suite'::text,'interior_floor_area_m2'::text), (33,'garden_suite'::text,'lane_centreline_setback_m'::text), (34,'garden_suite'::text,'lot_coverage_pct'::text), (35,'garden_suite'::text,'rear_setback_m'::text), (36,'garden_suite'::text,'rear_soft_landscaping_pct'::text), (37,'garden_suite'::text,'separation_m'::text), (38,'garden_suite'::text,'side_setback_m'::text), (39,'garden_suite'::text,'side_setback_street_m'::text), (40,'garden_suite'::text,'upper_side_setback_m'::text), (41,'laneway_suite'::text,'ancillary_coverage_pct'::text), (42,'laneway_suite'::text,'building_length_m'::text), (43,'laneway_suite'::text,'building_width_m'::text), (44,'laneway_suite'::text,'gfa_m2'::text), (45,'laneway_suite'::text,'height_m'::text), (46,'laneway_suite'::text,'interior_floor_area_m2'::text), (47,'laneway_suite'::text,'lane_centreline_setback_m'::text), (48,'laneway_suite'::text,'lot_coverage_pct'::text), (49,'laneway_suite'::text,'rear_setback_m'::text), (50,'laneway_suite'::text,'rear_soft_landscaping_pct'::text), (51,'laneway_suite'::text,'separation_m'::text), (52,'laneway_suite'::text,'side_setback_m'::text), (53,'laneway_suite'::text,'side_setback_street_m'::text), (54,'laneway_suite'::text,'upper_side_setback_m'::text)) p(i, structure, target) CROSS JOIN ( VALUES ('detached_house'::text), ('detached_houseplex'::text), ('semi_detached_houseplex'::text), ('semi_detached_house'::text), ('house_with_secondary_suite'::text)) c(class) CROSS JOIN LATERAL ( SELECT (l.class_results -> c.class) -> ((p.i - 1)::text) AS o) ov CROSS JOIN LATERAL ( SELECT CASE WHEN ov.o IS NULL THEN l.codes[p.i] ELSE (ov.o ->> 0)::smallint END AS code, CASE WHEN ov.o IS NULL THEN l.numbers[p.i] ELSE (ov.o ->> 1)::double precision END AS num, CASE WHEN ov.o IS NULL THEN l.reason_ids[p.i] ELSE (ov.o ->> 2)::integer END AS rid, CASE WHEN ov.o IS NULL THEN l.winner_ids[p.i] ELSE (ov.o ->> 3)::integer END AS wid, CASE WHEN ov.o IS NULL THEN l.evidence_kinds[p.i] ELSE (ov.o ->> 4)::smallint END AS ek, CASE WHEN ov.o IS NULL THEN l.evidence_ref_ids[p.i] ELSE (ov.o ->> 5)::integer END AS ref) r LEFT JOIN bylaw_resolution_units u ON u.unit_key = r.wid LEFT JOIN bylaw_resolution_texts tr ON tr.text_key = r.rid LEFT JOIN bylaw_resolution_texts tf ON tf.text_key = r.ref WHERE (cardinality(l.codes) = 61)`);

export const bylawResolutionOptionResults = pgView("bylaw_resolution_option_results", {	parcelId: integer("parcel_id"),
	lotGate: text("lot_gate"),
	class: text(),
	structure: text(),
	target: text(),
	option: text(),
	status: text(),
	valueKind: text("value_kind"),
	value: doublePrecision(),
	reason: text(),
	winnerUnitId: text("winner_unit_id"),
	winnerLayer: text("winner_layer"),
	evidenceKind: text("evidence_kind"),
	evidenceRef: text("evidence_ref"),
	sharedWithBase: boolean("shared_with_base"),
}).as(sql`SELECT l.parcel_id, l.lot_gate, c.class, p.structure, p.target, p.option, CASE r.code WHEN 0 THEN 'applies' WHEN 1 THEN 'applies' WHEN 2 THEN 'applies' WHEN 3 THEN 'not_applicable' WHEN 4 THEN 'not_evaluated' END AS status, CASE r.code WHEN 0 THEN 'number' WHEN 1 THEN 'unlimited' WHEN 2 THEN 'unregulated' END AS value_kind, r.num AS value, tr.text AS reason, u.unit_id AS winner_unit_id, u.layer AS winner_layer, CASE r.ek WHEN 0 THEN 'clause' WHEN 1 THEN 'absence' WHEN 2 THEN 'provincial' WHEN 3 THEN 'disapply' WHEN 4 THEN 'label_absent' END AS evidence_kind, tf.text AS evidence_ref, r.shared AS shared_with_base FROM bylaw_resolution_lots l CROSS JOIN (VALUES (55, 'principal', 'height_m', 'flat_or_shallow_roof', 15), (56, 'principal', 'height_m', 'pitched', 15), (57, 'principal', 'main_wall_height_m', 'flat_or_shallow_roof', 20), (58, 'principal', 'main_wall_height_m', 'pitched', 20), (59, 'principal', 'upper_storey_setback_m', 'flat_or_shallow_roof', 26), (60, 'principal', 'upper_storey_setback_m', 'pitched', 26), (61, 'principal', 'pitched_roof_slope_min', NULL, NULL)) AS p (i, structure, target, option, base_i) CROSS JOIN (VALUES ('detached_house')) AS c (class) CROSS JOIN LATERAL (SELECT l.codes[p.i] = 5 AS shared) s CROSS JOIN LATERAL (SELECT s.shared, CASE WHEN s.shared THEN l.codes[p.base_i] ELSE l.codes[p.i] END AS code, CASE WHEN s.shared THEN l.numbers[p.base_i] ELSE l.numbers[p.i] END AS num, CASE WHEN s.shared THEN l.reason_ids[p.base_i] ELSE l.reason_ids[p.i] END AS rid, CASE WHEN s.shared THEN l.winner_ids[p.base_i] ELSE l.winner_ids[p.i] END AS wid, CASE WHEN s.shared THEN l.evidence_kinds[p.base_i] ELSE l.evidence_kinds[p.i] END AS ek, CASE WHEN s.shared THEN l.evidence_ref_ids[p.base_i] ELSE l.evidence_ref_ids[p.i] END AS ref) r LEFT JOIN bylaw_resolution_units u ON u.unit_key = r.wid LEFT JOIN bylaw_resolution_texts tr ON tr.text_key = r.rid LEFT JOIN bylaw_resolution_texts tf ON tf.text_key = r.ref WHERE cardinality(l.codes) = 61`);

export const bylawResolutionLotStamps = pgView("bylaw_resolution_lot_stamps", {	parcelId: integer("parcel_id"),
	lotGate: text("lot_gate"),
	permitted: smallint().array(),
	permittedTextIds: integer("permitted_text_ids").array(),
	tableVersion: text("table_version"),
	evaluatorVersion: text("evaluator_version"),
	rowSha: text("row_sha"),
}).as(sql`SELECT parcel_id, lot_gate, permitted, permitted_text_ids, encode(table_version, 'hex'::text) AS table_version, encode(evaluator_version, 'hex'::text) AS evaluator_version, encode(row_sha, 'hex'::text) AS row_sha FROM bylaw_resolution_lots l`);