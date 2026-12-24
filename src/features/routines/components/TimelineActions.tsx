import { Pencil } from 'lucide-react';

interface TimelineActionsProps {
  isEditMode: boolean;
  onEnterEdit: () => void;
}

export function TimelineActions({
  isEditMode,
  onEnterEdit,
}: TimelineActionsProps) {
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

    </>
  );
}
