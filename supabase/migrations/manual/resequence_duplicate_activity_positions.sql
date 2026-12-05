-- TODO(developer): Tinjau hasil check_routine_integrity.sql, lalu jalankan script perbaikan ini secara manual jika diperlukan.
BEGIN;

WITH duplicate_routines AS (
  SELECT DISTINCT routine_id
  FROM public.activities
  GROUP BY routine_id, position
  HAVING count(*) > 1
),
ranked_activities AS (
  SELECT activity.id,
         row_number() OVER (
           PARTITION BY activity.routine_id
           ORDER BY activity.position, activity.created_at, activity.id
         ) - 1 AS new_position
  FROM public.activities AS activity
  JOIN duplicate_routines USING (routine_id)
)
UPDATE public.activities AS activity
SET position = ranked_activities.new_position::integer
FROM ranked_activities
WHERE activity.id = ranked_activities.id;

COMMIT;
