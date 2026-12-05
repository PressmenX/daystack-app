import { X } from 'lucide-react';
import { UI_MESSAGES } from '../../../constants/messages';
import { useModalHistory } from '../../../common/useModalHistory';
import type { Activity, ActivityFormValues } from '../routine.types';
import { ActivityCreateForm } from './ActivityCreateForm';
import { ActivityEditForm } from './ActivityEditForm';

interface ActivityFormModalProps {
  open: boolean;
  editingActivity: Activity | null;
  isSubmitting: boolean;
  onSubmitValues: (values: ActivityFormValues) => Promise<boolean>;
  onSubmitManyValues: (values: ActivityFormValues[]) => Promise<boolean>;
  onToggleCompletion: (activity: Activity) => Promise<boolean>;
  onRequestDelete: (activity: Activity) => void;
  onClose: () => void;
}

export function ActivityFormModal({
  open,
  editingActivity,
  isSubmitting,
  onSubmitValues,
  onSubmitManyValues,
  onToggleCompletion,
  onRequestDelete,
  onClose,
}: ActivityFormModalProps) {
  useModalHistory(open, onClose);

  if (!open) {
    return null;
  }

  const isEditing = Boolean(editingActivity);

  return (
    <div
      className="modal modal-open modal-bottom sm:modal-middle"
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-box rounded-t-3xl bg-surface p-4 sm:rounded-3xl sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-content">
            {isEditing
              ? 'Ubah Aktivitas'
              : UI_MESSAGES.ACTIVITY.ADD_ACTION}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_MESSAGES.ACTIVITY.CANCEL}
            className="flex min-h-10 min-w-10 items-center justify-center rounded-xl text-content-disabled hover:bg-surface-muted hover:text-content-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {editingActivity ? (
          <ActivityEditForm
            activity={editingActivity}
            isSubmitting={isSubmitting}
            onSubmit={onSubmitValues}
            onToggleCompletion={onToggleCompletion}
            onRequestDelete={onRequestDelete}
            onClose={onClose}
          />
        ) : (
          <ActivityCreateForm
            isSubmitting={isSubmitting}
            onSubmit={onSubmitManyValues}
            onClose={onClose}
          />
        )}
      </div>
      <div
        className="modal-backdrop bg-neutral/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
    </div>
  );
}
