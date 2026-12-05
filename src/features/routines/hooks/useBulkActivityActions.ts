import { useCallback } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { getErrorMessage } from '../../../common/errorUtils';
import { useToast } from '../../../common/useToast';
import { UI_MESSAGES } from '../../../constants/messages';
import { activityService } from '../activityService';
import type {
  Activity,
  ActivityFormValues,
  BulkActivityMutationResult,
  Routine,
} from '../routine.types';

interface UseBulkActivityActionsProps {
  routine: Routine | null;
  activities: Activity[];
  userId: string;
  setActivities: Dispatch<SetStateAction<Activity[]>>;
  setIsMutating: Dispatch<SetStateAction<boolean>>;
}

function getBulkFailureMessage(
  failures: Array<{ reason: unknown }>,
): string | null {
  if (failures.length === 0) {
    return null;
  }
  return getErrorMessage(
    failures[0].reason,
    UI_MESSAGES.ACTIVITY.MUTATION_ERROR,
  );
}

export function useBulkActivityActions({
  routine,
  activities,
  userId,
  setActivities,
  setIsMutating,
}: UseBulkActivityActionsProps) {
  const { showToast } = useToast();

  const addActivities = useCallback(
    async (values: ActivityFormValues[]): Promise<boolean> => {
      if (!routine) {
        return false;
      }
      const validValues = values.filter((item) => item.name.trim().length > 0);
      if (validValues.length === 0) {
        return false;
      }
      setIsMutating(true);
      try {
        const nextPosition =
          activities.length > 0
            ? Math.max(...activities.map((activity) => activity.position)) + 1
            : 0;
        const created = await activityService.createActivities({
          routineId: routine.id,
          userId,
          startPosition: nextPosition,
          values: validValues,
        });
        setActivities((prev) => [...prev, ...created]);
        return true;
      } catch (err) {
        const message = getErrorMessage(
          err,
          UI_MESSAGES.ACTIVITY.MUTATION_ERROR,
        );
        showToast(message, 'error');
        return false;
      } finally {
        setIsMutating(false);
      }
    },
    [activities, routine, setActivities, setIsMutating, showToast, userId]
  );

  const completeActivities = useCallback(
    async (activityIds: string[]): Promise<BulkActivityMutationResult> => {
      const selectedIds = new Set(activityIds);
      const selectedActivities = activities.filter((item) => selectedIds.has(item.id));
      if (selectedActivities.length === 0) {
        return { failedIds: [] };
      }

      setIsMutating(true);
      setActivities((prev) =>
        prev.map((item) =>
          selectedIds.has(item.id) ? { ...item, is_completed: true } : item
        )
      );

      try {
        const results = await Promise.allSettled(
          selectedActivities.map((item) =>
            activityService.toggleActivityCompletion(item.id, userId, true)
          )
        );
        const updatedActivities = new Map<string, Activity>();
        const failedActivities: Array<{ id: string; reason: unknown }> = [];

        results.forEach((result, index) => {
          const activity = selectedActivities[index];
          if (result.status === 'fulfilled') {
            updatedActivities.set(activity.id, result.value);
          } else {
            failedActivities.push({ id: activity.id, reason: result.reason });
          }
        });

        const failedIds = new Set(failedActivities.map((item) => item.id));
        const previousCompletion = new Map(
          selectedActivities.map((item) => [item.id, item.is_completed])
        );
        setActivities((prev) =>
          prev.map((item) => {
            const updated = updatedActivities.get(item.id);
            if (updated) {
              return updated;
            }
            if (failedIds.has(item.id)) {
              return {
                ...item,
                is_completed: previousCompletion.get(item.id) ?? item.is_completed,
              };
            }
            return item;
          })
        );

        const failureMessage = getBulkFailureMessage(failedActivities);
        if (failureMessage) {
          showToast(failureMessage, 'error');
        }

        return { failedIds: [...failedIds] };
      } finally {
        setIsMutating(false);
      }
    },
    [activities, setActivities, setIsMutating, showToast, userId]
  );

  const deleteActivities = useCallback(
    async (activityIds: string[]): Promise<BulkActivityMutationResult> => {
      if (activityIds.length === 0) {
        return { failedIds: [] };
      }

      setIsMutating(true);
      try {
        const results = await Promise.allSettled(
          activityIds.map((id) => activityService.deleteActivity(id, userId))
        );
        const deletedIds = new Set<string>();
        const failedActivities: Array<{ id: string; reason: unknown }> = [];

        results.forEach((result, index) => {
          const activityId = activityIds[index];
          if (result.status === 'fulfilled') {
            deletedIds.add(activityId);
          } else {
            failedActivities.push({ id: activityId, reason: result.reason });
          }
        });

        setActivities((prev) =>
          prev.filter((item) => !deletedIds.has(item.id))
        );

        const failureMessage = getBulkFailureMessage(failedActivities);
        if (failureMessage) {
          showToast(failureMessage, 'error');
        }

        return { failedIds: failedActivities.map((item) => item.id) };
      } finally {
        setIsMutating(false);
      }
    },
    [setActivities, setIsMutating, showToast, userId]
  );

  const saveOrder = useCallback(
    async (orderedActivities: Activity[]): Promise<boolean> => {
      setIsMutating(true);
      try {
        const orderedIds = orderedActivities.map((item) => item.id);
        await activityService.reorderActivities(orderedIds);
        setActivities(
          orderedActivities.map((item, index) => ({ ...item, position: index }))
        );
        return true;
      } catch (err) {
        const message = getErrorMessage(
          err,
          'Gagal menyimpan urutan aktivitas.',
        );
        showToast(message, 'error');
        return false;
      } finally {
        setIsMutating(false);
      }
    },
    [setActivities, setIsMutating, showToast]
  );

  return { addActivities, completeActivities, deleteActivities, saveOrder };
}
