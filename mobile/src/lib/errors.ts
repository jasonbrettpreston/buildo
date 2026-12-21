// SPEC LINK: docs/specs/03-mobile/99_mobile_state_architecture.md §9.6
//             (adversarial review: Gemini F4 + DeepSeek #7 consensus)
//
// Leaf module containing the typed-error class hierarchy used across the
// mobile app. ZERO side-effect imports — no firebase, no MMKV, no Sentry.
// This lets pure modules (e.g., `decideAuthGateRoute`) and their unit tests
// import the error classes without dragging the entire native-module graph
// into the test environment.
//
// `apiClient.ts` re-exports these for backward compatibility — existing
// callers (`useUserProfile`, `_layout.tsx`, etc.) continue to import from
// `@/lib/apiClient` and get the same classes.

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * task-452 SEARCHFIX.4 (RR-0444 2b): the parcel 403 for a parcel_tool holder at this month's allowance (src/features/leads/api/error-mapping.ts
 * reportLimitReached, code REPORT_LIMIT_REACHED). Still an ApiError(403), so every `instanceof ApiError` reader is unchanged. It keeps the 403's own
 * limit and reset date (null when the body did not carry them typed right); the wall draws the entitlement read's values, never these (RR-0310).
 */
export class ReportLimitError extends ApiError {
  readonly code = 'REPORT_LIMIT_REACHED';
  constructor(
    public readonly reportsLimit: number | null,
    public readonly resetsOn: string | null,
  ) {
    super(403, 'Forbidden');
    this.name = 'ReportLimitError';
  }
}

/** task-452: the parcel 403 for a person without an active parcel_tool subscription (error-mapping.ts forbiddenSubscription, code SUBSCRIPTION_REQUIRED). */
export class SubscriptionRequiredError extends ApiError {
  readonly code = 'SUBSCRIPTION_REQUIRED';
  constructor() {
    super(403, 'Forbidden');
    this.name = 'SubscriptionRequiredError';
  }
}

/** task-556 (MF-144, PLAN-556-v5 section 3.7): the house-details route's 403 while its entry switch is off (route.ts ENTRY_OFF). Still an ApiError(403), in
 *  the SearchFix.4 form. */
export class EntryOffError extends ApiError {
  readonly code = 'ENTRY_OFF';
  constructor() {
    super(403, 'Forbidden');
    this.name = 'EntryOffError';
  }
}

/** task-556: the house-details route's path (the hook posts to it; apiClient keeps its refusal codes for it only). */
export const HOUSE_DETAILS_PATH = '/api/parcels/house-details';
/** task-556: the codes of POST /api/parcels/house-details that keep their code (route.ts, error-mapping.ts), FOOTPRINT_EXCEEDS_LOT the wild-mistake refusal. */
export const HOUSE_DETAILS_CODES: readonly string[] = ['INVALID_JSON', 'VALIDATION_FAILED', 'FOOTPRINT_NOT_ALLOWED', 'BASEMENT_REQUIRED', 'STOREYS_NOT_ALLOWED', 'HOUSE_DETAILS_ALREADY_ENTERED', 'PARCEL_NOT_FOUND', 'FOOTPRINT_EXCEEDS_LOT'];
/** task-556: a 400, 404 or 409 of the house-details route with one of its codes. Still an ApiError; the server's words are never kept as a shown line. */
export const HOUSE_DETAILS_HIT_CODE = 'HOUSE_DETAILS_ALREADY_ENTERED';
export class HouseDetailsRefusalError extends ApiError {
  constructor(status: number, public readonly code: string) {
    super(status, code);
    this.name = 'HouseDetailsRefusalError';
  }
}

// task-271 (PLAN-271-v2 M1): an optional third value, the server's label of the deletion date (the entitlement read's 403); '' when not served.
export class AccountDeletedError extends Error {
  constructor(
    public readonly account_deleted_at: string,
    public readonly days_remaining: number,
    public readonly deletes_on_display: string = '',
  ) {
    super('Account is scheduled for deletion');
    this.name = 'AccountDeletedError';
  }
}

export class RateLimitError extends Error {
  constructor(public readonly retryAfterSeconds: number) {
    super(`Rate limited — retry after ${retryAfterSeconds}s`);
    this.name = 'RateLimitError';
  }
}

export class NetworkError extends Error {
  constructor(cause: unknown) {
    super('Network request failed');
    this.name = 'NetworkError';
    this.cause = cause;
  }
}
