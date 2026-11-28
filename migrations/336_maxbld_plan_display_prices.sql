-- MF-86 (task-466, McWeb card 7; PLAN-466-v1 section 4 B1; MF-86 plan D-3 c, approved at .cursor/MCFRONTEND-QUEUE.md:644): the two plan amounts the
-- web plans page and the landing show, saved by the operator with the Stripe price ids. Ledger claim: ~/Buildo-scratch/ids/mig-336.
--   D-3 c (~/Buildo-scratch/mcfrontend/MF-86/plan.md:157-158): the price shows from a DB setting saved with the Stripe price ids; no live Stripe read on
--   the page; a check compares the stored amount with the Stripe Price and fails loudly on a mismatch (the admin save, configs route). Migration 322
--   inserted the id settings only (322:60-70), so the amount rows are their own migration with a claimed number, as D-3 c names.
--   Two rows, the migration 322 / 219 form: variable_value 0, variable_value_json an empty JSONB string (empty = unset; the page leaves the price
--   out), migration-only and never in the seed (the text kind, src/lib/admin/text-settings.json). No amount is seeded: the amounts are whatever the
--   sandbox or live Stripe price holds, saved by the operator and checked at save (RR-0541, MORNING-DECISIONS.md:2791, "use the existing stripe prices").
-- Idempotent: ON CONFLICT (variable_key) DO NOTHING. Re-running changes nothing. No table or column changes; schema.ts does not move.
-- WRITTEN, NOT APPLIED here: the orchestrator's DB job rehearses it on the test stack with the real hooks, then the operator's typed GO on dev.
--
-- SPEC LINK: docs/specs/02-web-admin/20_stripe_web_checkout.md section 2 (dated note 2026-11-28: the plan amounts)
-- SPEC LINK: docs/specs/02-web-admin/86_control_panel.md section 5 (dated note 2026-11-28: the two amount settings)

-- UP
BEGIN;

INSERT INTO logic_variables (variable_key, variable_value, variable_value_json, description) VALUES
  ('parcel_tool_price_display_basic', 0, '""'::jsonb, 'MF-86 (task-466; D-3 c, .cursor/MCFRONTEND-QUEUE.md:644; RR-0541): the monthly amount of the MaxBLD Basic plan in dollars with two decimals (for example 9.99, no $ sign), shown on the web plans page and the landing as server text. JSONB string; empty = unset (the page leaves the price, per and tax lines out). Saved in the admin group MaxBLD Stripe only with the Basic price id set (stripe_price_id_parcel_tool_basic); the save retrieves that Stripe price and refuses unless it is active, CAD, monthly and the same amount. Inserted by migration 336. CONSUMED by src/lib/stripe/parcel-plans.ts (readPlanDisplayPrices) and src/app/api/admin/control-panel/configs/route.ts (the save check).'),
  ('parcel_tool_price_display_pro', 0, '""'::jsonb, 'MF-86 (task-466; D-3 c, .cursor/MCFRONTEND-QUEUE.md:644; RR-0541): the monthly amount of the MaxBLD Pro plan in dollars with two decimals (for example 14.99, no $ sign), shown on the web plans page and the landing as server text. JSONB string; empty = unset (the page leaves the price, per and tax lines out). Saved in the admin group MaxBLD Stripe only with the Pro price id set (stripe_price_id_parcel_tool_pro); the save retrieves that Stripe price and refuses unless it is active, CAD, monthly and the same amount. Inserted by migration 336. CONSUMED by src/lib/stripe/parcel-plans.ts (readPlanDisplayPrices) and src/app/api/admin/control-panel/configs/route.ts (the save check).')
ON CONFLICT (variable_key) DO NOTHING;

COMMIT;

-- DOWN — comment-only (lessons.md: migrate.js executes every uncommented line). Forward-fix is the normal path.
-- BEGIN;
--   DELETE FROM logic_variables WHERE variable_key IN ('parcel_tool_price_display_basic', 'parcel_tool_price_display_pro');
-- COMMIT;
