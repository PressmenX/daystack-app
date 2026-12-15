import { Check } from 'lucide-react';

interface ActivityTimelineNodeProps {
  isEditMode: boolean;
  isSelected: boolean;
  isCompleted: boolean;
  isNext: boolean;
  activityName: string;
  onSelect: () => void;
}

export function ActivityTimelineNode({
  isEditMode,
  isSelected,
  isCompleted,
  isNext,
  activityName,
  onSelect,
}: ActivityTimelineNodeProps) {
  return (
    <div className="relative z-10 flex shrink-0 items-center justify-center">
      {isNext && !isEditMode ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 z-0 rounded-full border-2 border-tertiary/60 motion-safe:animate-ping"
        />
      ) : null}
      {isEditMode ? (
        <button
          type="button"
          data-mode-control
          role="checkbox"
          aria-checked={isSelected}
          aria-label={`Pilih aktivitas ${activityName}`}
          onClick={onSelect}
          className="relative z-20 flex h-12 w-12 items-center justify-center rounded-full transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-info"
        >
          {isSelected ? (
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-info text-info-content">
              <Check className="h-4 w-4 stroke-3" />
            </span>
          ) : (
            <span className="h-6 w-6 rounded-full border-2 border-outline bg-surface-container-lowest" />
          )}
        </button>
      ) : isCompleted ? (
        <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-brand ring-4 ring-brand/15" />
      ) : isNext ? (
        <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-tertiary bg-tertiary-container ring-4 ring-tertiary/25 shadow-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-tertiary" />
        </span>
      ) : (
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-outline" />
      )}
    </div>
  );
}
