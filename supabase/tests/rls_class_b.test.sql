-- SPEC LINK: docs/specs/00-architecture/114_rls_policy_catalog.md §4 (Class B
--   default deny, migration 227) + §11 ("a table added without a default-deny
--   policy" guard — the schema-introspection test below is that guard) + §10
--   (Class B positive/negative rows).
-- Run via: supabase test db  (see docs/runbook/README.md "pgTAP RLS suite").

begin;
create extension if not exists pgtap with schema extensions;
select plan(12);

-- ── §11 guard: every public table has RLS enabled ─────────────────────────
-- Definitional, not enumerated: any future table that lands without
-- ENABLE ROW LEVEL SECURITY appears in this result and fails the suite.
-- Documented exclusion list (keep in sync with Spec 114 §2):
--   * spatial_ref_sys — PostGIS extension-owned system table, out of the
--     catalog scope entirely ("Flagged, not classified").
select is_empty(
  $$select relname::text from pg_class
     where relrowsecurity = false
       and relkind = 'r'
       and relnamespace = 'public'::regnamespace
       and relname not in ('spatial_ref_sys')$$,
  'every public table has RLS enabled (documented exclusions: spatial_ref_sys)'
);

-- ── Positive: owner connection is unaffected (pipeline sanity probe) ──────
select lives_ok(
  $$select count(*) from permits$$,
  'positive: table-owner connection still reads permits normally (D1)'
);

-- ── Negative: authenticated is fully denied on Class B tables ─────────────
-- TRANSIENT grant, rolled back with this transaction (live posture: zero
-- standing grants for anon/authenticated, Spec 114 §1). Without it every
-- statement fails at the GRANT layer; WITH it, the default-deny RLS (zero
-- policies) is what produces the zero-rows/rejected-INSERT results below —
-- which is the §4 property this suite locks.
grant select on permits to authenticated;
grant insert on logic_variables to authenticated;
-- MF-19 (migration 305; Spec 114 §2 dated note 2026-11-11): parcel_user_inputs is Class B (RLS on, no policy).
grant select on parcel_user_inputs to authenticated;
-- MF-51 (migration 335; Spec 114 §2): user_tracked_lots is Class B (RLS on, no policy), as parcel_user_inputs.
grant select on user_tracked_lots to authenticated;
-- MF-51: one owner row, the one the JWT below names, so the read further down returns 0 because the table is default-deny and not because it is empty.
insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000aa', 'rls-tl-user-a@test.local');
insert into parcels (parcel_id) values ('MF51-RLS-A');
insert into user_tracked_lots (user_id, parcel_id) values ('00000000-0000-0000-0000-0000000000aa', 'MF51-RLS-A');
-- ST.P1 (task-265, migration 337; Spec 114 §2 dated note 2026-11-29): parcel_report_records is Class B (RLS on, no policy), as user_tracked_lots.
-- One owner row on the same lot, so the read further down returns 0 because the table is default-deny and not because it is empty.
grant select on parcel_report_records to authenticated;
insert into parcel_report_records (parcel_pk, option_key, layer2_table_version, layer2_evaluator_version, settings_sha, catalogue_sha, switchboard_sha,
                                   building_types_sha, shape_sha, fields, content_sha)
  select id, 'detached_house', 'T1', 'E1', 's', 'c', 'w', 'b', 'h', '[]'::jsonb, 'x' from parcels where parcel_id = 'MF51-RLS-A';
-- MB-42 (task-97, migration 342; Spec 114 §2 dated note 2026-12-09): parcel_owner_inputs is Class B (RLS on, no policy, the anon and authenticated
-- grants revoked, D-86), as parcel_report_records. The grant below is this suite's own (the parcel_user_inputs form), so the zero-rows read further down
-- comes from RLS and not from a missing grant; one owner row on the same lot, so the read returns 0 because the table is default-deny and not empty.
grant select on parcel_owner_inputs to authenticated;
insert into parcel_owner_inputs (parcel_id, input_key, value_num)
  select id, 'footprint_m2', 72.68 from parcels where parcel_id = 'MF51-RLS-A';

set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000aa', true);
select set_config('request.jwt.claims',
  json_build_object('sub', '00000000-0000-0000-0000-0000000000aa', 'role', 'authenticated')::text, true);

select results_eq(
  $$select count(*) from permits$$,
  ARRAY[0::bigint],
  'negative: authenticated gets zero rows from a populated Class B table'
);
select throws_ok(
  $$insert into logic_variables (variable_key, variable_value) values ('rls_test_key', 0)$$,
  '42501',
  NULL,
  'negative: authenticated INSERT into a Class B table is rejected'
);
select results_eq(
  $$select count(*) from parcel_user_inputs$$,
  ARRAY[0::bigint],
  'negative: authenticated reads zero rows from parcel_user_inputs (MF-19, Class B)'
);
select results_eq(
  $$select count(*) from user_tracked_lots$$,
  ARRAY[0::bigint],
  'negative: authenticated reads zero rows from user_tracked_lots (MF-51, Class B)'
);
select results_eq(
  $select count(*) from parcel_report_records$,
  ARRAY[0::bigint],
  'negative: authenticated reads zero rows from parcel_report_records (ST.P1, Class B)'
);
select results_eq(
  $$select count(*) from parcel_owner_inputs$$,
  ARRAY[0::bigint],
  'negative: authenticated reads zero rows from parcel_owner_inputs (MB-42, Class B)'
);
reset role;

-- MF-19: parcel_user_inputs carries no policy (Class B: RLS on, zero policies; the server owner connection is the only path).
select is_empty(
  $$select policyname::text from pg_policies where tablename = 'parcel_user_inputs'$$,
  'parcel_user_inputs has no RLS policy (MF-19, Class B)'
);

-- MF-51: user_tracked_lots carries no policy (Class B: RLS on, zero policies; the server owner connection, scoped by the session uid, is the only path).
select is_empty(
  $$select policyname::text from pg_policies where tablename = 'user_tracked_lots' and schemaname = 'public'$$,
  'user_tracked_lots has no RLS policy (MF-51, Class B)'
);

-- ST.P1: parcel_report_records carries no policy (Class B: RLS on, zero policies; the server owner connection is the only path).
select is_empty(
  $select policyname::text from pg_policies where tablename = 'parcel_report_records' and schemaname = 'public'$,
  'parcel_report_records has no RLS policy (ST.P1, Class B)'
);

-- MB-42: parcel_owner_inputs carries no policy (Class B: RLS on, zero policies; the server owner connection is the only path).
select is_empty(
  $$select policyname::text from pg_policies where tablename = 'parcel_owner_inputs' and schemaname = 'public'$$,
  'parcel_owner_inputs has no RLS policy (MB-42, Class B)'
);

select * from finish();
rollback;
