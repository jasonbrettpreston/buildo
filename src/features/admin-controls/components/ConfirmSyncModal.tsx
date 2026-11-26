'use client';
/**
 * ConfirmSyncModal — diff preview dialog before committing changes.
 * Shows Old → New for each changed variable (a string-valued variable shows its string, task-71).
 * Uses Shadcn Dialog on desktop, Shadcn Drawer on mobile (spec §12.5).
 *
 * SPEC LINK: docs/specs/02-web-admin/86_control_panel.md §5 Phase 6
 */

import React from 'react';
import type { MarketplaceConfig, ConfigUpdatePayload } from '@/lib/admin/control-panel';

interface ConfirmSyncModalProps {
  open: boolean;
  diff: ConfigUpdatePayload;
  productionConfig: MarketplaceConfig;
  onConfirm: () => void;
  onCancel: () => void;
  isPending?: boolean;
}

function formatValue(val: number | string | null | undefined): string {
  if (val === null || val === undefined || val === '') return '—';
  return String(val);
}

export function ConfirmSyncModal({
  open,
  diff,
  productionConfig,
  onConfirm,
  onCancel,
  isPending = false,
}: ConfirmSyncModalProps) {
  if (!open) return null;

  const changedVars = diff.logicVariables ?? [];
  const changedTrades = diff.tradeConfigs ?? [];
  const changedCells = diff.scopeMatrix ?? [];
  const changedRates = diff.pricingRates ?? [];
  const changedLines = diff.pricingLines ?? [];
  const totalChanges = changedVars.length + changedTrades.length + changedCells.length
    + changedRates.length + changedLines.length;

  return (
    // Backdrop — disabled during pending save to prevent race with in-flight PUT
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center"
      onClick={isPending ? undefined : onCancel}
    >
      {/* Modal panel */}
      <div
        className="w-full max-w-lg rounded-t-2xl bg-white p-6 shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-1 text-lg font-semibold text-gray-900">Confirm Changes</h2>
        <p className="mb-4 text-sm text-gray-500">
          {totalChanges === 0
            ? 'No changes to apply.'
            : `Review ${totalChanges} change(s) before applying.`}
        </p>

        {/* Logic variables diff */}
        {changedVars.length > 0 && (
          <section className="mb-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              Platform Variables
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-xs text-gray-400">
                  <th className="pb-1 font-medium">Variable</th>
                  <th className="pb-1 font-medium">Old</th>
                  <th className="pb-1 font-medium">New</th>
                </tr>
              </thead>
              <tbody>
                {changedVars.map((lv) => {
                  const prod = productionConfig.logicVariables.find((v) => v.key === lv.key);
                  // task-71: a row whose jsonValue is a string (a text setting, a closed-list value) shows that
                  // string, old and new; its numeric value is 0 stored and null in the draft, which says nothing.
                  const oldShown = typeof prod?.jsonValue === 'string' ? prod.jsonValue : prod?.value;
                  const newShown = typeof lv.jsonValue === 'string' ? lv.jsonValue : lv.value;
                  return (
                    <tr key={lv.key} className="border-b border-gray-50">
                      <td className="py-1 font-mono text-gray-800">{lv.key}</td>
                      <td className="py-1 text-gray-500">{formatValue(oldShown)}</td>
                      <td className="py-1 font-medium text-blue-700">{formatValue(newShown)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        )}

        {/* Trade configs diff */}
        {changedTrades.length > 0 && (
          <section className="mb-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              Trade Configurations ({changedTrades.length} trade{changedTrades.length > 1 ? 's' : ''})
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-xs text-gray-400">
                  <th className="pb-1 font-medium">Trade</th>
                  <th className="pb-1 font-medium">Field</th>
                  <th className="pb-1 font-medium">Old</th>
                  <th className="pb-1 font-medium">New</th>
                </tr>
              </thead>
              <tbody>
                {changedTrades.map((t) => {
                  const prod = productionConfig.tradeConfigs.find((p) => p.tradeSlug === t.tradeSlug);
                  // Show one row per changed field
                  const fields = Object.entries(t).filter(([k]) => k !== 'tradeSlug') as Array<[string, unknown]>;
                  return fields.map(([field, newVal]) => (
                    <tr key={`${t.tradeSlug}:${field}`} className="border-b border-gray-50">
                      <td className="py-1 font-mono text-xs text-gray-800">{t.tradeSlug}</td>
                      <td className="py-1 text-xs text-gray-500">{field}</td>
                      <td className="py-1 text-xs text-gray-500">{formatValue(prod ? (prod as unknown as Record<string, number | null | undefined>)[field] : undefined)}</td>
                      <td className="py-1 text-xs font-medium text-blue-700">{formatValue(newVal as number | null | undefined)}</td>
                    </tr>
                  ));
                })}
              </tbody>
            </table>
          </section>
        )}

        {/* Scope matrix diff */}
        {changedCells.length > 0 && (
          <section className="mb-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              Scope Matrix ({changedCells.length} cell{changedCells.length > 1 ? 's' : ''})
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-xs text-gray-400">
                  <th className="pb-1 font-medium">Permit</th>
                  <th className="pb-1 font-medium">Structure</th>
                  <th className="pb-1 font-medium">Old</th>
                  <th className="pb-1 font-medium">New</th>
                </tr>
              </thead>
              <tbody>
                {changedCells.map((c) => {
                  const prod = productionConfig.scopeMatrix.find(
                    (p) => p.permitType === c.permitType && p.structureType === c.structureType,
                  );
                  return (
                    <tr key={`${c.permitType}:${c.structureType}`} className="border-b border-gray-50">
                      <td className="py-1 font-mono text-xs text-gray-800">{c.permitType}</td>
                      <td className="py-1 font-mono text-xs text-gray-800">{c.structureType}</td>
                      <td className="py-1 text-xs text-gray-500">{formatValue(prod?.gfaAllocationPercentage)}</td>
                      <td className="py-1 text-xs font-medium text-blue-700">{formatValue(c.gfaAllocationPercentage)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        )}

        {/* Pricing rates diff — batch-2 row 2.5 (Spec 88 §2.3 / Spec 124 R-AU) */}
        {changedRates.length > 0 && (
          <section className="mb-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              Cost Rates ({changedRates.length} rate{changedRates.length > 1 ? 's' : ''})
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-xs text-gray-400">
                  <th className="pb-1 font-medium">Archetype</th>
                  <th className="pb-1 font-medium">Field</th>
                  <th className="pb-1 font-medium">Old</th>
                  <th className="pb-1 font-medium">New</th>
                </tr>
              </thead>
              <tbody>
                {changedRates.map((r) => {
                  const prod = productionConfig.pricingRates.find((p) => p.archetype === r.archetype);
                  const fields = Object.entries(r).filter(([k]) => k !== 'archetype') as Array<[string, unknown]>;
                  return fields.map(([field, newVal]) => (
                    <tr key={`${r.archetype}:${field}`} className="border-b border-gray-50">
                      <td className="py-1 font-mono text-xs text-gray-800">{r.archetype}</td>
                      <td className="py-1 text-xs text-gray-500">{field}</td>
                      <td className="py-1 text-xs text-gray-500">
                        {formatValue(prod ? (prod as unknown as Record<string, number | null | undefined>)[field] : undefined)}
                      </td>
                      <td className="py-1 text-xs font-medium text-blue-700">
                        {typeof newVal === 'string' || typeof newVal === 'number' || newVal === null || newVal === undefined
                          ? formatValue(newVal as string | number | null | undefined)
                          : JSON.stringify(newVal)}
                      </td>                    </tr>
                  ));
                })}
              </tbody>
            </table>
          </section>
        )}

        {/* Pricing lines diff — batch-2 row 2.5 */}
        {changedLines.length > 0 && (
          <section className="mb-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              Cost Lines ({changedLines.length} line{changedLines.length > 1 ? 's' : ''})
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-xs text-gray-400">
                  <th className="pb-1 font-medium">Line</th>
                  <th className="pb-1 font-medium">Field</th>
                  <th className="pb-1 font-medium">Old</th>
                  <th className="pb-1 font-medium">New</th>
                </tr>
              </thead>
              <tbody>
                {changedLines.map((l) => {
                  const prod = productionConfig.pricingLines.find((p) => p.id === l.id);
                  const fields = Object.entries(l).filter(([k]) => k !== 'id') as Array<[string, unknown]>;
                  return fields.map(([field, newVal]) => (
                    <tr key={`${l.id}:${field}`} className="border-b border-gray-50">
                      <td className="py-1 font-mono text-xs text-gray-800">{l.id}</td>
                      <td className="py-1 text-xs text-gray-500">{field}</td>
                      <td className="py-1 text-xs text-gray-500">
                        {prod
                          ? JSON.stringify((prod as unknown as Record<string, unknown>)[field])
                          : '—'}
                      </td>
                      <td className="py-1 text-xs font-medium text-blue-700">{JSON.stringify(newVal)}</td>
                    </tr>
                  ));
                })}
              </tbody>
            </table>
          </section>
        )}

        {/* Action buttons */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="h-11 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700
                       hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isPending || totalChanges === 0}
            className="h-11 rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white
                       hover:bg-blue-700 disabled:opacity-50"
          >
            {isPending ? 'Applying…' : 'Confirm & Apply'}
          </button>
        </div>
      </div>
    </div>
  );
}
