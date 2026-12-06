import { useRef, useState } from 'react';
import { useToast } from '../../../common/useToast';
import type { Activity, ActivityFormValues } from '../routine.types';
import { useGlobalRoutine } from './useGlobalRoutine';
import { useRoutineEditMode } from './useRoutineEditMode';

export function useRoutineWorkspaceController(userId: string) {
  const routine = useGlobalRoutine(userId);
  const { showToast } = useToast();
  const [formOpen, setFormOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const [deletingActivity, setDeletingActivity] = useState<Activity | null>(null);
  const [bulkDeleteConfirmOpen, setBulkDeleteConfirmOpen] = useState(false);
  const [clearAllConfirmOpen, setClearAllConfirmOpenState] = useState(false);
  const clearAllConfirmOpenRef = useRef(false);
  const [deleteCompletedConfirmOpen, setDeleteCompletedConfirmOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const editMode = useRoutineEditMode({
    activities: routine.activities,
    isMutating: routine.isMutating,
    saveOrder: routine.saveOrder,
    onExitEditMode: () => setSelectedIds(new Set()),
  });

  function setClearAllConfirmOpen(open: boolean): void {
    clearAllConfirmOpenRef.current = open;
    setClearAllConfirmOpenState(open);
  }

  function openAddModal(): void {
    setEditingActivity(null);
    setFormOpen(true);
  }

  function openActivityDetails(activity: Activity): void {
    setEditingActivity(activity);
    setFormOpen(true);
  }

  async function handleFormSubmit(values: ActivityFormValues): Promise<boolean> {
    if (!editingActivity) {
      return false;
    }
    return routine.updateActivity(editingActivity.id, values);
  }

  async function handleBulkFormSubmit(values: ActivityFormValues[]): Promise<boolean> {
    return routine.addActivities(values);
  }

  async function handleConfirmDelete(): Promise<void> {
    if (!deletingActivity) {
      return;
    }
    const ok = await routine.deleteActivity(deletingActivity.id);
    if (ok) {
      setSelectedIds((previous) => {
        const next = new Set(previous);
        next.delete(deletingActivity.id);
        return next;
      });
      setDeletingActivity(null);
    }
  }

  function toggleSelection(activityId: string): void {
    setSelectedIds((previous) => {
      const next = new Set(previous);
      if (next.has(activityId)) {
        next.delete(activityId);
      } else {
        next.add(activityId);
      }
      return next;
    });
  }

  async function handleCompleteSelected(): Promise<void> {
    const activityIds = [...selectedIds];
    const result = await routine.completeActivities(activityIds);
    setSelectedIds(new Set(result.failedIds));
    if (activityIds.length > 0 && result.failedIds.length === 0) {
      showToast('Tugas terpilih ditandai selesai.', 'success');
    }
  }

  async function handleCompleteAll(): Promise<void> {
    const activityIds = routine.activities.map((activity) => activity.id);
    if (activityIds.length === 0) {
      return;
    }

    const result = await routine.completeActivities(activityIds);
    setSelectedIds(new Set(result.failedIds));
    if (result.failedIds.length > 0) {
      return;
    }

    showToast('Semua tugas ditandai selesai.', 'success');
    await editMode.handleExitEditMode();
  }

  async function handleDeleteSelected(): Promise<void> {
    const activityIds = [...selectedIds];
    const result = await routine.deleteActivities(activityIds);
    setSelectedIds(new Set(result.failedIds));
    setBulkDeleteConfirmOpen(false);
    if (activityIds.length > 0 && result.failedIds.length === 0) {
      showToast('Tugas terpilih berhasil dihapus.', 'success');
    }
  }

  async function handleClearAll(): Promise<void> {
    const activityIds = routine.activities.map((activity) => activity.id);
    const result = await routine.deleteActivities(activityIds);
    setSelectedIds(new Set(result.failedIds));

    const shouldExitEditMode =
      editMode.mode === 'edit' &&
      activityIds.length > 0 &&
      result.failedIds.length === 0;
    const modalHistoryBack =
      shouldExitEditMode && clearAllConfirmOpenRef.current
        ? new Promise<void>((resolve) => {
            window.addEventListener('popstate', () => resolve(), {
              once: true,
            });
          })
        : null;
    setClearAllConfirmOpen(false);

    if (shouldExitEditMode) {
      if (modalHistoryBack) {
        await modalHistoryBack;
      }
      await editMode.handleExitEditMode(false);
    }

    if (activityIds.length > 0 && result.failedIds.length === 0) {
      showToast('Semua tugas berhasil dihapus.', 'success');
    }
  }

  async function handleDeleteCompleted(): Promise<void> {
    const completedIds = routine.activities
      .filter((activity) => activity.is_completed)
      .map((activity) => activity.id);
    const result = await routine.deleteActivities(completedIds);
    const completedIdSet = new Set(completedIds);
    setSelectedIds((previous) => {
      const next = new Set(
        [...previous].filter((id) => !completedIdSet.has(id)),
      );
      result.failedIds.forEach((id) => next.add(id));
      return next;
    });
    setDeleteCompletedConfirmOpen(false);
    if (completedIds.length > 0 && result.failedIds.length === 0) {
      showToast('Tugas yang sudah selesai berhasil dihapus.', 'success');
    }
  }

  function closeForm(): void {
    setFormOpen(false);
  }

  return {
    routine,
    mode: editMode.mode,
    draftActivities: editMode.draftActivities,
    selectedIds,
    formOpen,
    editingActivity,
    deletingActivity,
    bulkDeleteConfirmOpen,
    clearAllConfirmOpen,
    deleteCompletedConfirmOpen,
    enterEditMode: () => {
      setSelectedIds(new Set());
      editMode.enterEditMode();
    },
    exitEditMode: editMode.handleExitEditMode,
    openAddModal,
    openActivityDetails,
    handleFormSubmit,
    handleBulkFormSubmit,
    handleConfirmDelete,
    toggleSelection,
    handleCompleteSelected,
    handleCompleteAll,
    handleDeleteSelected,
    handleClearAll,
    handleDeleteCompleted,
    handleDragEnd: editMode.handleDragEnd,
    toggleActivity: routine.toggleActivity,
    setDeletingActivity,
    setBulkDeleteConfirmOpen,
    setClearAllConfirmOpen,
    setDeleteCompletedConfirmOpen,
    closeForm,
  };
}
