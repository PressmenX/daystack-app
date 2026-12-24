import { ChevronUp } from "lucide-react";
import { useState } from "react";
import type { AuthUser } from "../../../common/common.types";
import { AppHeader } from "./AppHeader";
import { ConfirmModal } from "./ConfirmModal";
import { formatIndonesianDate } from "../../../common/dateUtils";
import { useRoutineWorkspaceController } from "../hooks/useRoutineWorkspaceController";
import { ActivityCreateForm } from "./ActivityCreateForm";
import { ActivityFormModal } from "./ActivityFormModal";
import { ActivityTimeline } from "./ActivityTimeline";
import { ProgressCard } from "./ProgressCard";

const PROGRESS_VISIBILITY_STORAGE_KEY =
  "daystack:global-routines-progress-visible";

interface RoutineWorkspaceProps {
  user: AuthUser;
  onLogout: () => Promise<void>;
}

export function RoutineWorkspace({ user, onLogout }: RoutineWorkspaceProps) {
  const controller = useRoutineWorkspaceController(user.id);
  const { routine, mode } = controller;
  const shouldShowProgress =
    mode !== "edit" && (routine.isLoading || routine.activities.length > 0);
  const [isProgressVisible, setProgressVisible] = useState(
    () =>
      window.localStorage.getItem(PROGRESS_VISIBILITY_STORAGE_KEY) !== "false",
  );
  const isProgressExpanded = isProgressVisible && shouldShowProgress;

  function toggleProgressVisibility(): void {
    const nextVisibility = !isProgressVisible;
    window.localStorage.setItem(
      PROGRESS_VISIBILITY_STORAGE_KEY,
      String(nextVisibility),
    );
    setProgressVisible(nextVisibility);
  }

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
      onOpenDetails={controller.openActivityDetails}
      onToggleCompletion={controller.toggleActivity}
      onSelect={controller.toggleSelection}
      onDragEnd={controller.handleDragEnd}
    />
  );

  return (
    <div className="min-h-screen bg-surface-subtle">
      <div className="mx-auto min-h-screen w-full max-w-md bg-surface-subtle lg:max-w-6xl">
        <div className="sticky top-0 z-100 lg:static">
          <div className="relative">
            <AppHeader
              dateLabel={formatIndonesianDate()}
              user={user}
              onLogout={onLogout}
              isEditMode={mode === "edit"}
              selectedCount={controller.selectedIds.size}
              activityCount={routine.activities.length}
              completedCount={routine.progress.completedCount}
              isMutating={routine.isMutating}
              onExitEditMode={() => void controller.exitEditMode()}
              onCompleteSelected={() =>
                void controller.handleCompleteSelected()
              }
              onDeleteSelected={() => controller.setBulkDeleteConfirmOpen(true)}
              onCompleteAllActivities={controller.handleCompleteAll}
              onRequestDeleteAll={() => controller.setClearAllConfirmOpen(true)}
              onRequestDeleteCompleted={() =>
                controller.setDeleteCompletedConfirmOpen(true)
              }
            />
            {shouldShowProgress ? (
              <>
                <div
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
                    isProgressExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div
                    aria-hidden={!isProgressExpanded}
                    inert={!isProgressExpanded}
                    className={`min-h-0 overflow-hidden transition-opacity duration-200 ${
                      isProgressExpanded
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
                  >
                    <ProgressCard
                      idPrefix="mobile-progress"
                      activities={routine.activities}
                      progress={routine.progress}
                      isLoading={routine.isLoading}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={
                    isProgressVisible
                      ? "Sembunyikan progress bar"
                      : "Tampilkan progress bar"
                  }
                  aria-expanded={isProgressExpanded}
                  onClick={toggleProgressVisibility}
                  className="absolute bottom-px left-1/2 z-20 inline-flex h-5 w-8 -translate-x-1/2 items-center justify-center rounded-full text-content-disabled transition-colors hover:bg-primary-container/50 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
                >
                  <ChevronUp
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-300 ease-out ${
                      isProgressExpanded ? "" : "rotate-180"
                    }`}
                  />
                </button>
              </>
            ) : null}
          </div>
        </div>

        <main className="mx-auto max-w-6xl px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:pb-24 lg:pt-8">
          <div
            className={`flex flex-col gap-6 lg:grid lg:items-start ${
              isProgressExpanded
                ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6"
                : "lg:grid-cols-[minmax(0,0fr)_minmax(0,1fr)] lg:gap-0"
            }`}
          >
            <div
              aria-hidden={!isProgressExpanded}
              inert={!isProgressExpanded}
              className={`hidden min-w-0 overflow-clip transition-opacity duration-300 ease-out lg:block ${
                isProgressExpanded
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            >
              <div className="space-y-5 lg:sticky lg:top-24">
                <ProgressCard
                  idPrefix="desktop-progress"
                  activities={routine.activities}
                  progress={routine.progress}
                  isLoading={routine.isLoading}
                />
              </div>
            </div>

            <div className="min-w-0">{timeline}</div>
          </div>
        </main>

        {mode !== "edit" ? (
          <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="pointer-events-auto mx-auto w-full max-w-md lg:max-w-2xl">
              <ActivityCreateForm
                isSubmitting={routine.isMutating}
                onSubmit={controller.handleBulkFormSubmit}
              />
            </div>
          </div>
        ) : null}

        <ActivityFormModal
          open={controller.formOpen}
          editingActivity={controller.editingActivity}
          isSubmitting={routine.isMutating}
          onSubmitValues={controller.handleFormSubmit}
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
    </div>
  );
}
