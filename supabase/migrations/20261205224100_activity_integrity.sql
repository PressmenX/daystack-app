-- TODO(developer): Jalankan query pemeriksaan dan tangani Global Routines ganda secara manual sebelum menerapkan indeks unik ini.
CREATE UNIQUE INDEX IF NOT EXISTS routines_one_global_per_user_idx
  ON public.routines (user_id)
  WHERE kind = 'global';

CREATE OR REPLACE FUNCTION public.reorder_activities(p_activity_ids uuid[])
RETURNS void
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  requested_count integer;
  updated_count integer;
BEGIN
  IF p_activity_ids IS NULL THEN
    RAISE EXCEPTION 'Daftar ID Activity wajib diisi.'
      USING ERRCODE = '22004';
  END IF;

  requested_count := cardinality(p_activity_ids);

  WITH requested AS (
    SELECT activity_id, ordinal_position - 1 AS new_position
    FROM unnest(p_activity_ids) WITH ORDINALITY AS input(activity_id, ordinal_position)
  ),
  updated AS (
    UPDATE public.activities AS activity
    SET position = requested.new_position
    FROM requested
    WHERE activity.id = requested.activity_id
      AND activity.user_id = auth.uid()
    RETURNING activity.id
  )
  SELECT count(*)::integer
    INTO updated_count
    FROM updated;

  IF updated_count <> requested_count THEN
    RAISE EXCEPTION 'Jumlah Activity yang diperbarui tidak sesuai dengan jumlah ID.'
      USING ERRCODE = 'P0001';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.reorder_activities(uuid[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.reorder_activities(uuid[]) TO authenticated;
