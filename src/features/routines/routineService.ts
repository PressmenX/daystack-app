import {
  DEFAULT_GLOBAL_ROUTINE_NAME,
  ROUTINE_KIND,
  ROUTINE_MODE,
  SUPABASE_TABLES,
} from '../../constants/appConstants';
import {
  getSupabaseClient,
} from '../../lib/supabase';
import type { Activity, Routine } from './routine.types';

interface GlobalRoutinePayload {
  routine: Routine;
  activities: Activity[];
}

export const routineService = {
  async fetchGlobalRoutine(userId: string): Promise<GlobalRoutinePayload> {
    const client = getSupabaseClient();

    let { data: routine, error: routineError } = await client
        .from(SUPABASE_TABLES.ROUTINES)
        .select('*')
        .eq('user_id', userId)
        .eq('kind', ROUTINE_KIND.GLOBAL)
        .maybeSingle();

    if (routineError) {
      throw new Error(routineError.message);
    }

    if (!routine) {
      const { data: created, error: createError } = await client
          .from(SUPABASE_TABLES.ROUTINES)
          .insert({
            user_id: userId,
            name: DEFAULT_GLOBAL_ROUTINE_NAME,
            kind: ROUTINE_KIND.GLOBAL,
            mode: ROUTINE_MODE.CHECKLIST,
          })
          .select('*')
          .single();

      if (createError?.code === '23505') {
        const { data: existing, error: retryError } = await client
          .from(SUPABASE_TABLES.ROUTINES)
          .select('*')
          .eq('user_id', userId)
          .eq('kind', ROUTINE_KIND.GLOBAL)
          .maybeSingle();

        if (retryError) {
          throw new Error(retryError.message);
        }
        if (!existing) {
          throw new Error(createError.message);
        }
        routine = existing;
      } else if (createError || !created) {
        throw new Error(createError?.message || 'Gagal membuat Global Routines.');
      } else {
        routine = created;
      }
    }

    const { data: activities, error: activitiesError } = await client
      .from(SUPABASE_TABLES.ACTIVITIES)
      .select('*')
      .eq('routine_id', routine.id)
      .eq('user_id', userId)
      .order('position', { ascending: true });

    if (activitiesError) {
      throw new Error(activitiesError.message);
    }

    return {
      routine: routine as Routine,
      activities: (activities ?? []) as Activity[],
    };
  },
};
