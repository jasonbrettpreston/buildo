SET default_transaction_read_only = on;
SELECT inet_server_addr() AS host, current_database() AS db, current_setting('default_transaction_read_only') AS ro;
-- q1
SELECT s.building_type, p.zoning_class, s.field_id, s.status, s.reason, count(*) AS n
FROM parcel_maxbld_scenarios s JOIN parcels p ON p.id = s.parcel_id
WHERE s.field_id IN ('roof_allowance_pitched_m', 'height_fit_pitched_m', 'main_wall_height_fit_pitched_m', 'roof_pitch_a', 'gfa_pitched_m2', 'gfa_pitched_a_m2')
GROUP BY 1, 2, 3, 4, 5 ORDER BY 1, 2, 3, 4, 5;
-- q1b, q2, q3, q4, q8 (a value is present only on a computed row; compares round at 9 places)
WITH f AS (
SELECT parcel_id, building_type,
  max(value) FILTER (WHERE field_id = 'height_fit_pitched_m') AS peak,
  max(value) FILTER (WHERE field_id = 'main_wall_height_fit_pitched_m') AS wall,
  max(value) FILTER (WHERE field_id = 'height_max_m') AS hmax,
  max(value) FILTER (WHERE field_id = 'half_span_a_m') AS span,
  max(value) FILTER (WHERE field_id = 'storeys_max') AS smax,
  max(value) FILTER (WHERE field_id = 'wall_storeys') AS ws,
  max(value) FILTER (WHERE field_id = 'wall_storeys_fit_pitched') AS w,
  bool_or(field_id = 'height_max_m' AND status = 'unlimited') AS h_open,
  bool_or(field_id = 'roof_pitch_a' AND status <> 'computed') AS pitch_open
FROM parcel_maxbld_scenarios
WHERE field_id IN ('height_fit_pitched_m', 'main_wall_height_fit_pitched_m', 'height_max_m', 'half_span_a_m', 'storeys_max', 'wall_storeys', 'wall_storeys_fit_pitched', 'roof_pitch_a')
GROUP BY 1, 2)
SELECT building_type,
count(*) FILTER (WHERE least(ws, smax) = w AND round(peak, 9) <> round(hmax, 9)) AS q1b,
count(*) FILTER (WHERE h_open AND smax IS NOT NULL) AS q2,
count(*) FILTER (WHERE round(wall, 9) > round(peak, 9)) AS q3,
count(*) FILTER (WHERE round(peak, 9) > round(hmax, 9)) AS q4,
count(*) FILTER (WHERE pitch_open AND span > 0 AND (peak - wall) / span < 0.1) AS q8
FROM f GROUP BY 1 ORDER BY 1;
-- q5
SELECT s.status, s.value AS stored_height_max_m, count(*) AS n, array_agg(p.id ORDER BY p.id) AS lot_ids
FROM parcels p JOIN parcel_maxbld_scenarios s ON s.parcel_id = p.id AND s.building_type = 'detached_houseplex' AND s.field_id = 'height_max_m'
WHERE p.zoning_class = 'RM' AND (COALESCE(p.zoning_overlays #>> '{height_overlay,applied}', 'false') <> 'true' OR p.zoning_overlays #>> '{height_overlay,height_max_m}' IS NULL)
GROUP BY 1, 2 ORDER BY 1, 2;
-- q6
SELECT a.application_number, a.decision AS application_decision, v.item_ordinal, v.target, v.required_value, v.proposed_value, v.decision AS variance_state, s.value AS stored_height_max_m
FROM coa_applications a
JOIN coa_notice_variances v ON v.application_number = a.application_number AND v.retired_at IS NULL
JOIN parcel_maxbld_scenarios s ON s.parcel_id = a.zoning_dominant_parcel_id AND s.building_type = 'detached_houseplex' AND s.field_id = 'height_max_m'
JOIN parcel_maxbld_scenarios r ON r.parcel_id = s.parcel_id AND r.building_type = s.building_type AND r.field_id = 'roof_pitch_a' AND r.status <> 'computed'
WHERE v.target IN ('height_m', 'main_wall_height_m')
ORDER BY 1, 3;
-- q7 (saved per run by psql -o into the job folder; the two files compared by diff outside the database)
SELECT parcel_id, building_type, field_id, status, round(value, 9) AS v9, reason, flags
FROM parcel_maxbld_scenarios ORDER BY 1, 2, 3;
