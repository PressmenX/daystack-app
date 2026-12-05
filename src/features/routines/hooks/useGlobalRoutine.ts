import { useCallback, useEffect, useMemo, useState } from 'react';
import { getErrorMessage } from '../../../common/errorUtils';
import type { Activity, Routine, RoutineProgress } from '../routine.types';
import { routineService } from '../routineService';
import { useBulkActivityActions } from './useBulkActivityActions';
import { useSingleActivityActions } from './useSingleActivityActions';

export function useGlobalRoutine(userId: string) {
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadRoutine = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const payload = await routineService.fetchGlobalRoutine(userId);
      setRoutine(payload.routine);
      setActivities(payload.activities);
    } catch (err) {
      const message = getErrorMessage(err, 'Gagal memuat data rutinitas.');
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    void loadRoutine();
  }, [loadRoutine]);

  const progress: RoutineProgress = useMemo(() => {
    const totalCount = activities.length;
    const completedCount = activities.filter((item) => item.is_completed).length;
    const remainingCount = totalCount - completedCount;
    const percentage =
      totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
    return { completedCount, totalCount, percentage, remainingCount };
  }, [activities]);

  const singleActivityActions = useSingleActivityActions({
    userId,
    setActivities,
    setIsMutating,
  });
  const bulkActivityActions = useBulkActivityActions({
    routine,
    activities,
    userId,
    setActivities,
    setIsMutating,
  });

  return {
    routine,
    activities,
    progress,
    isLoading,
    isMutating,
    error,
    reload: loadRoutine,
    addActivities: bulkActivityActions.addActivities,
    updateActivity: singleActivityActions.updateActivity,
    toggleActivity: singleActivityActions.toggleActivity,
    completeActivities: bulkActivityActions.completeActivities,
    deleteActivity: singleActivityActions.deleteActivity,
    deleteActivities: bulkActivityActions.deleteActivities,
    saveOrder: bulkActivityActions.saveOrder,
  };
}
