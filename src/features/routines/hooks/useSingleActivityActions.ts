import { useCallback } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { getErrorMessage } from '../../../common/errorUtils';
import { useToast } from '../../../common/useToast';
import { UI_MESSAGES } from '../../../constants/messages';
import { activityService } from '../activityService';
import type { Activity, ActivityFormValues } from '../routine.types';

interface UseSingleActivityActionsProps {
  userId: string;
  setActivities: Dispatch<SetStateAction<Activity[]>>;
  setIsMutating: Dispatch<SetStateAction<boolean>>;
}

export function useSingleActivityActions({
  userId,
  setActivities,
  setIsMutating,
}: UseSingleActivityActionsProps) {
  const { showToast } = useToast();

  const updateActivity = useCallback(
    async (activityId: string, values: ActivityFormValues): Promise<boolean> => {
      setIsMutating(true);
      try {
        const updated = await activityService.updateActivity({
          activityId,
          userId,
          values,
        });
        setActivities((prev) =>
          prev.map((item) => (item.id === activityId ? updated : item))
        );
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
    [setActivities, setIsMutating, showToast, userId]
  );

  const toggleActivity = useCallback(
    async (activity: Activity): Promise<boolean> => {
      const nextCompleted = !activity.is_completed;
      setActivities((prev) =>
        prev.map((item) =>
          item.id === activity.id ? { ...item, is_completed: nextCompleted } : item
        )
      );
      try {
        const updated = await activityService.toggleActivityCompletion(
          activity.id,
          userId,
          nextCompleted
        );
        setActivities((prev) =>
          prev.map((item) => (item.id === activity.id ? updated : item))
        );
        return true;
      } catch (err) {
        setActivities((prev) =>
          prev.map((item) =>
            item.id === activity.id ? { ...item, is_completed: activity.is_completed } : item
          )
        );
        const message = getErrorMessage(
          err,
          UI_MESSAGES.ACTIVITY.MUTATION_ERROR,
        );
        showToast(message, 'error');
        return false;
      }
    },
    [setActivities, showToast, userId]
  );

  const deleteActivity = useCallback(
    async (activityId: string): Promise<boolean> => {
      setIsMutating(true);
      try {
        await activityService.deleteActivity(activityId, userId);
        setActivities((prev) =>
          prev.filter((item) => item.id !== activityId)
        );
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
    [setActivities, setIsMutating, showToast, userId]
  );

  return { updateActivity, toggleActivity, deleteActivity };
}
