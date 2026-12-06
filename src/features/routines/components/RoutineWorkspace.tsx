import type { AuthUser } from '../../../common/common.types';
import { AppHeader } from './AppHeader';
import { ConfirmModal } from './ConfirmModal';
import { formatIndonesianDate } from '../../../common/dateUtils';
import { useRoutineWorkspaceController } from '../hooks/useRoutineWorkspaceController';
import { ActivityFormModal } from './ActivityFormModal';
import { ActivityTimeline } from './ActivityTimeline';
import { ProgressCard } from './ProgressCard';

interface RoutineWorkspaceProps {
  user: AuthUser;
  onLogout: () => Promise<void>;
}

export function RoutineWorkspace({ user, onLogout }: RoutineWorkspaceProps) {
  const controller = useRoutineWorkspaceController(user.id);
  const { routine, mode } = controller;

  const timeline = (
    <ActivityTimeline
      activities={routine.activities}
      draftActivities={controller.draftActivities}
      selectedIds={controller.selectedIds}
      isLoading={routine.isLoading}
      error={routine.error}
      mode={mode}
      onEnterEdit={controller.enterEditMode}
      onRetry={() => void routine.reload()}
      onAdd={controller.openAddModal}
      onOpenDetails={controller.openActivityDetails}
      onToggleCompletion={controller.toggleActivity}
      onSelect={controller.toggleSelection}
      onDragEnd={controller.handleDragEnd}
    />
  );

  return (
    <div className="min-h-screen bg-surface-subtle pb-24 lg:pb-12">
      <AppHeader
        dateLabel={formatIndonesianDate()}
        user={user}
        onLogout={onLogout}
        isEditMode={mode === 'edit'}
        selectedCount={controller.selectedIds.size}
        activityCount={routine.activities.length}
        completedCount={routine.progress.completedCount}
        isMutating={routine.isMutating}
        onExitEditMode={() => void controller.exitEditMode()}
        onCompleteSelected={() => void controller.handleCompleteSelected()}
        onDeleteSelected={() => controller.setBulkDeleteConfirmOpen(true)}
        onCompleteAllActivities={controller.handleCompleteAll}
        onRequestDeleteAll={() => controller.setClearAllConfirmOpen(true)}
        onRequestDeleteCompleted={() =>
          controller.setDeleteCompletedConfirmOpen(true)
        }
      />


      <main
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          mode === 'edit' ? 'pt-4 lg:pt-4' : 'pt-6 lg:pt-8'
        }`}
      >
        <div className="space-y-1 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6 lg:space-y-0">
          <div
            className={
              mode === 'edit'
                ? 'space-y-5 lg:col-span-5'
                : 'space-y-5 lg:sticky lg:top-24 lg:col-span-5'
            }
          >
            <ProgressCard
              progress={routine.progress}
              isMutating={routine.isMutating}
              isLoading={routine.isLoading}
              onClearAll={() => controller.setClearAllConfirmOpen(true)}
            />
          </div>

          <div className="lg:col-span-7">
            {timeline}
          </div>
        </div>
      </main>

      <ActivityFormModal
        open={controller.formOpen}
        editingActivity={controller.editingActivity}
        isSubmitting={routine.isMutating}
        onSubmitValues={controller.handleFormSubmit}
        onSubmitManyValues={controller.handleBulkFormSubmit}
        onToggleCompletion={controller.toggleActivity}
        onRequestDelete={controller.setDeletingActivity}
        onClose={controller.closeForm}
      />

      <ConfirmModal
        open={Boolean(controller.deletingActivity)}
        title="Hapus Aktivitas?"
        description="Aktivitas yang dihapus tidak dapat dikembalikan dari Global Routines Anda."
        confirmLabel="Hapus"
        isLoading={routine.isMutating}
        onConfirm={controller.handleConfirmDelete}
        onCancel={() => controller.setDeletingActivity(null)}
      />

      <ConfirmModal
        open={controller.bulkDeleteConfirmOpen}
        title="Hapus aktivitas terpilih?"
        description="Aktivitas terpilih yang dihapus tidak dapat dikembalikan."
        confirmLabel="Hapus"
        isLoading={routine.isMutating}
        onConfirm={controller.handleDeleteSelected}
        onCancel={() => controller.setBulkDeleteConfirmOpen(false)}
      />

      <ConfirmModal
        open={controller.clearAllConfirmOpen}
        title="Hapus semua aktivitas?"
        description="Semua aktivitas akan dihapus permanen dan tidak dapat dikembalikan."
        confirmLabel="Hapus"
        isLoading={routine.isMutating}
        onConfirm={controller.handleClearAll}
        onCancel={() => controller.setClearAllConfirmOpen(false)}
      />

      <ConfirmModal
        open={controller.deleteCompletedConfirmOpen}
        title="Hapus tugas yang sudah selesai?"
        description="Tugas yang sudah selesai akan dihapus permanen. Tugas yang belum selesai tidak akan terhapus."
        confirmLabel="Hapus"
        isLoading={routine.isMutating}
        onConfirm={controller.handleDeleteCompleted}
        onCancel={() => controller.setDeleteCompletedConfirmOpen(false)}
      />
    </div>
  );
}
