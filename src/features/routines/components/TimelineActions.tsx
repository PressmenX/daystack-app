import { Pencil, Plus } from 'lucide-react';
import { UI_MESSAGES } from '../../../constants/messages';
import { useToast } from '../../../common/useToast';

interface TimelineActionsProps {
  isEditMode: boolean;
  onEnterEdit: () => void;
  onAdd: () => void;
}

export function TimelineActions({
  isEditMode,
  onEnterEdit,
  onAdd,
}: TimelineActionsProps) {
  const { toasts } = useToast();
  const isToastVisible = toasts.length > 0;

  return (
    <>
      <div className="hidden items-center gap-2 lg:flex">
        {!isEditMode ? (
          <button
            type="button"
            aria-label="Edit"
            title="Edit"
            onClick={onEnterEdit}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-brand bg-brand text-brand-content shadow-lg ring-2 ring-brand/30 transition-colors hover:brightness-110 focus-visible:outline-2 focus-visible:outline-brand"
          >
            <Pencil className="h-5 w-5" />
          </button>
        ) : null}
        <button
          type="button"
          onClick={onAdd}
          className="btn min-h-10.5 rounded-xl border-none bg-neutral px-4 text-sm font-semibold text-neutral-content hover:bg-neutral"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah</span>
        </button>
      </div>

      <div className="flex items-center lg:hidden">
        {!isEditMode ? (
          <button
            type="button"
            aria-label="Edit"
            title="Edit"
            onClick={onEnterEdit}
            className="flex h-8 items-center gap-1 rounded-full border border-brand/50 bg-surface-container-lowest px-2.5 text-[11px] font-semibold text-brand shadow-sm transition-colors hover:bg-primary-container/60 focus-visible:outline-2 focus-visible:outline-brand"
          >
            <Pencil className="h-3 w-3" />
            <span>Edit</span>
          </button>
        ) : null}
      </div>

      <div
        className={`fixed ${
          isToastVisible ? 'bottom-16' : 'bottom-6'
        } right-3 z-30 flex w-auto max-w-md flex-col items-end gap-3 transition-all duration-300 ease-out lg:hidden`}
      >
        <button
          type="button"
          onClick={onAdd}
          aria-label={UI_MESSAGES.ACTIVITY.ADD_ACTION}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-neutral px-4 py-2 font-label text-xs font-semibold text-neutral-content shadow-md transition-transform hover:opacity-95 active:scale-95"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>Tambah</span>
        </button>
      </div>
    </>
  );
}
