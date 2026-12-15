import { Check, GripVertical } from 'lucide-react';
import type { DraggableAttributes } from '@dnd-kit/core';
import { useSortable } from '@dnd-kit/sortable';
import { formatDisplayTime } from '../routineUtils';
import { UI_MESSAGES } from '../../../constants/messages';
import type { Activity } from '../routine.types';

interface ActivityTimelineCardProps {
  activity: Activity;
  isEditMode: boolean;
  isSelected: boolean;
  isNext: boolean;
  isDragging: boolean;
  dragAttributes: DraggableAttributes;
  dragListeners: ReturnType<typeof useSortable>['listeners'];
  onOpenDetails: (activity: Activity) => void;
  onToggleCompletion: (activity: Activity) => Promise<boolean>;
}

export function ActivityTimelineCard({
  activity,
  isEditMode,
  isSelected,
  isNext,
  isDragging,
  dragAttributes,
  dragListeners,
  onOpenDetails,
  onToggleCompletion,
}: ActivityTimelineCardProps) {
  const formattedTime = formatDisplayTime(activity.start_time);

  return (
    <div
      data-activity-card
      className={`flex min-w-0 items-center justify-between gap-3 py-2 transition-colors duration-150 ease-out ${
        isEditMode && isSelected ? 'rounded-xl border border-info px-2' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onOpenDetails(activity)}
        aria-label={`Lihat detail aktivitas ${activity.name}`}
        className="flex min-w-0 flex-1 items-center text-left focus-visible:outline-2 focus-visible:outline-brand"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          {isNext ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-badge-next px-2 py-0.5 text-on-badge-next shadow-sm">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-on-badge-next" />
                <span className="font-label text-[10px] leading-3 font-semibold tracking-wide">
                  BERIKUTNYA
                </span>
              </span>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-2">
            <p
              className={`wrap-break-word ${
                activity.is_completed
                  ? 'font-title text-base leading-[22px] text-muted-ink line-through decoration-2 decoration-primary/60'
                  : isNext
                    ? 'font-headline text-base leading-6 font-bold tracking-tight text-on-tertiary-container'
                      : 'font-title text-sm leading-5 text-content'
              }`}
            >
              {activity.name}
            </p>
            {isDragging ? (
              <span className="rounded-md bg-warning-soft px-2 py-0.5 text-xs font-bold tracking-wide text-warning-foreground">
                DIGESER
              </span>
            ) : null}
          </div>

          {formattedTime && !isEditMode ? (
            <span
              aria-label={`Jam ${formattedTime}`}
              className={`font-mono text-xs leading-4 tabular-nums ${
                activity.is_completed
                  ? 'text-muted-ink'
                  : isNext
                    ? 'text-on-tertiary-container'
                    : 'text-muted-ink'
              }`}
            >
              {formattedTime}
            </span>
          ) : null}
        </div>
      </button>

      {!isEditMode ? (
        <button
          type="button"
          role="checkbox"
          aria-checked={activity.is_completed}
          aria-label={`${activity.is_completed ? UI_MESSAGES.ACTIVITY.MARK_UNDONE_ACTION : UI_MESSAGES.ACTIVITY.MARK_DONE_ACTION}: ${activity.name}`}
          onClick={() => void onToggleCompletion(activity)}
          className="relative inline-flex h-12 w-12 shrink-0 -mr-2 items-center justify-center rounded-full transition-colors hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-brand"
        >
          {isNext && !activity.is_completed ? (
            <span
              aria-hidden="true"
              className="absolute inset-2 rounded-full border-2 border-tertiary/60 motion-safe:animate-ping"
            />
          ) : null}
          <span
            className={`relative z-10 inline-flex shrink-0 items-center justify-center rounded-full ${
              activity.is_completed
                ? 'h-6 w-6 bg-brand text-brand-content ring-4 ring-brand/15 shadow-sm'
                : isNext
                  ? 'h-7 w-7 border-[2.5px] border-tertiary bg-tertiary-container/70 ring-4 ring-tertiary/25 shadow-sm'
                  : 'h-6 w-6 border-2 border-outline bg-surface-container-lowest'
            }`}
          >
            {activity.is_completed ? (
              <Check className="h-4 w-4" />
            ) : null}
          </span>
        </button>
      ) : (
        <button
          type="button"
          data-mode-control
          aria-label={`${UI_MESSAGES.DASHBOARD.DRAG_ACTIVITY_LABEL} ${activity.name}`}
          className={`mr-1 my-1 flex min-h-11 min-w-11 touch-none cursor-grab items-center justify-center rounded-xl transition-colors active:cursor-grabbing ${
            isDragging
              ? 'bg-brand/15 text-brand'
              : 'text-content-disabled hover:bg-surface-muted hover:text-content-secondary'
          }`}
          {...dragAttributes}
          {...dragListeners}
        >
          <GripVertical className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
