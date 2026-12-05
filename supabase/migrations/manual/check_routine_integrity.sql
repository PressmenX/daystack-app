-- TODO(developer): Jalankan query baca-saja ini sebelum menerapkan indeks Global Routines.
SELECT user_id, count(*) AS global_routine_count
FROM public.routines
WHERE kind = 'global'
GROUP BY user_id
HAVING count(*) > 1;

SELECT routine_id, position, count(*) AS activity_count
FROM public.activities
GROUP BY routine_id, position
HAVING count(*) > 1
ORDER BY routine_id, position;
