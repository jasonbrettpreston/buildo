// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 (dated note 2026-11-09) and 11a.7 (dated note 2026-12-07)
//
// task-485 (MF-130; RR-0874 three kinds of picture; RR-0877 "Corner lot would come first"; RR-0991 the picture place). The rule of one
// media_assets row, built on the server from the named request fields in the role's rule_keys order (media-contract.json roles). A post
// naming no rule field gets NULL (the place's default set). The rule is never taken from client JSON. Pure: no I/O.
import { CONTRACT, type MediaRole, type MediaUploadBody } from '@/lib/media/contract';

/** The role a row is stored under: blueprint exactly when the kind is blueprint; a report image's named role, else main. */
export function roleOf(body: Pick<MediaUploadBody, 'kind' | 'role'>): MediaRole | 'blueprint' {
  if (body.kind === 'blueprint') return 'blueprint';
  if (body.kind === 'report_image') return body.role ?? 'main';
  return 'main';
}

/** The rule object in rule_keys order, or null when no rule key is named (or the row has no role rule: ads and blueprints). */
export function buildRule(body: MediaUploadBody): Record<string, unknown> | null {
  const role = roleOf(body);
  if (body.kind !== 'report_image' || role === 'blueprint') return null;
  const values = body as unknown as Record<string, unknown>;
  const rule: Record<string, unknown> = {};
  for (const k of CONTRACT.roles[role].rule_keys) if (values[k] !== undefined) rule[k] = values[k];
  return Object.keys(rule).length === 0 ? null : rule;
}
