// SPEC LINK: backlog/docs/doc-16 - McStorage-policy-v2.md P3, P4 (every stored record carries its stamp; a stale stamp is never served and is recomputed);
//            docs/specs/01-pipeline/69a_mcbylaw_register.md M-384 (Layer 3 is the step's own pure core: the twin hashes what the core hashes, it computes
//            no value); docs/specs/00_engineering_standards.md (Standard 10.2: this file imports scripts/ code, it modifies none).
//
// ST.P1 (task-265; MORNING-DECISIONS.md:704 "stored with their stamp (Layer 2 table_version, evaluator_version, settings sha)"; :1404 D1 ruled c: the
// freshness compare of settings sha and evaluator version "moves with the storage record write (ST.P1)") · the CURRENT values of the two stamp parts the
// committed seed shas (seed-shas.ts) do not hold:
//   - the settings sha: the core stamps every row with sha256(settingVals(catalogue, the step's validated config)) (the core's lookupsFor). The current
//     value therefore needs the config read the compute itself makes (the step's own config reader, resolveConfig over the step descriptor), then the
//     catalogue's own settingVals and sha256 (scripts/lib/compute/maxbld/catalogue.js). One function, parity-locked against the core
//     (src/tests/admin-report-preview-live.logic.test.ts). A failed config read throws: the caller is fail closed (no record is served, nothing stored).
//   - the building-types sha: the core hashes the building-types seed into every row's content_sha (catalogue.js seedShas); the record stamps it.
// Server only. No write, no meter, no entitlement, no user id. The scripts modules are imported lazily, inside the functions.
import crypto from 'node:crypto';
import catalogue from '../../../scripts/seeds/bylaw/layer3-catalogue.json';
import buildingTypes from '../../../scripts/seeds/bylaw/building-types.json';
import { canonicalJson } from './seed-shas';

type Json = Record<string, unknown>;

/** sha256 hex of the canonical JSON (the twin of catalogue.js sha256 over seed-shas.ts canonicalJson). */
export const canonicalSha = (x: unknown): string => crypto.createHash('sha256').update(canonicalJson(x), 'utf8').digest('hex');

/** The building-types hash a step run on this tree hashes into every row (catalogue.js seedShas building_types_sha). */
export const CURRENT_BUILDING_TYPES_SHA: string = canonicalSha(buildingTypes);

interface CatalogueModule {
  settingVals(catalogue: unknown, logicVariables: Json): Json;
  sha256(x: unknown): string;
}
type ConfigReader = { resolveConfig(db: unknown, descriptor: unknown): Promise<{ values: Json }> };

/** A CommonJS module's export under either interop shape (named on the namespace, or on `default`). */
function exported<T>(mod: unknown, key: string): T {
  const m = mod as Record<string, unknown> & { default?: Record<string, unknown> };
  const v = m[key] ?? m.default?.[key];
  if (v === undefined) throw new Error(`settings-sha: the module does not export ${key}`);
  return v as T;
}

/**
 * The settings sha the core stamps for this validated step config: every catalogue setting's config value, hashed by the catalogue's own settingVals
 * and sha256 (the core's lookupsFor builds the same logic variables from the same config). A catalogue setting with no config value throws, as in the core.
 */
export async function settingsShaOf(config: Json): Promise<string> {
  const cat = await import('../../../scripts/lib/compute/maxbld/catalogue.js');
  const settingVals = exported<CatalogueModule['settingVals']>(cat, 'settingVals');
  const sha256 = exported<CatalogueModule['sha256']>(cat, 'sha256');
  const logicVariables: Json = {};
  for (const s of ((catalogue as { settings?: Array<{ id: string }> }).settings ?? [])) {
    if (!Object.prototype.hasOwnProperty.call(config, s.id)) throw new Error(`settings-sha: catalogue setting ${s.id} has no validated config value`);
    logicVariables[s.id] = { value: config[s.id] };
  }
  return sha256(settingVals(catalogue, logicVariables));
}

/** The current settings sha: the step's validated config (one read through the step's own config reader), then settingsShaOf. A failed read throws. */
export async function readCurrentSettingsSha(db: unknown): Promise<string> {
  const configReader = await import('../../../scripts/lib/step/config.js');
  const descriptorModule = await import('../../../scripts/compute-maxbld-scenarios.descriptor.json');
  const descriptor: unknown = (descriptorModule as { default?: unknown }).default ?? descriptorModule;
  const resolveConfig = exported<ConfigReader['resolveConfig']>(configReader, 'resolveConfig');
  const { values } = await resolveConfig(db, descriptor);
  return settingsShaOf(values);
}
