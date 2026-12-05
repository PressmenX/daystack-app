import { Clock, GripVertical, Trash2 } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { UI_MESSAGES } from '../../../constants/messages';
import type { BulkActivityFormValues } from '../routine.types';
import {
  ACTIVITY_NAME_VALIDATION,
  ACTIVITY_START_TIME_VALIDATION,
} from '../activityFormValidation';

interface SortableActivityRowProps {
  id: string;
  index: number;
  itemCount: number;
  register: UseFormRegister<BulkActivityFormValues>;
  errors: FieldErrors<BulkActivityFormValues>;
  onRemove: (index: number) => void;
}

export function SortableActivityRow({
  id,
  index,
  itemCount,
  register,
  errors,
  onRemove,
}: SortableActivityRowProps) {
  const {
    attributes,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={`${
        isDragging ? 'relative z-10' : ''
      }`}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_6rem_2rem_2rem] items-center gap-1 sm:grid-cols-[minmax(0,1fr)_6.5rem_2.25rem_2.25rem] sm:gap-1.5">
        <input
          id={`activity-name-${index}`}
          type="text"
          aria-label={`${UI_MESSAGES.ACTIVITY.NAME_LABEL} ${index + 1}`}
          placeholder={UI_MESSAGES.ACTIVITY.NAME_PLACEHOLDER}
          className="input input-bordered input-sm
         border-border bg-surface-subtle/70 px-3 text-sm text-content focus:border-brand focus:bg-surface focus:outline-none"
          {...register(`activities.${index}.name`, ACTIVITY_NAME_VALIDATION)}
        />
        <div className="relative min-w-0">
          <Clock className="pointer-events-none absolute left-2.5 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 text-content-disabled sm:left-3 sm:h-4 sm:w-4" />
          <input
            id={`activity-start-time-${index}`}
            type="time"
            aria-label={`${UI_MESSAGES.ACTIVITY.START_TIME_LABEL} ${index + 1}`}
            className="input input-sm input-bordered border-border bg-surface-subtle/70 pl-8 pr-1 text-xs text-content focus:border-brand focus:bg-surface focus:outline-none sm:pl-9 sm:pr-3 sm:text-sm"
            {...register(
              `activities.${index}.start_time`,
              ACTIVITY_START_TIME_VALIDATION,
            )}
          />
        </div>
        <button
          type="button"
          className="flex h-9 w-full items-center justify-center rounded-xl p-0 text-danger hover:bg-danger-soft disabled:cursor-not-allowed disabled:opacity-40"
          onClick={() => onRemove(index)}
          disabled={itemCount === 1}
          aria-label={`${UI_MESSAGES.ACTIVITY.DELETE_ACTION} ${index + 1}`}
        >
          <Trash2 className="h-4 w-4" />
        </button>
        <button
          ref={setActivatorNodeRef}
          type="button"
          className="flex h-9 w-full touch-none cursor-grab items-center justify-center rounded-xl p-0 text-content-disabled hover:bg-surface-muted hover:text-content-secondary active:cursor-grabbing"
          aria-label={`${UI_MESSAGES.DASHBOARD.DRAG_ACTIVITY_LABEL} ${index + 1}`}
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" />
        </button>
      </div>
      {errors.activities?.[index]?.name?.message ? (
        <p className="mt-1 text-xs font-medium text-danger">
          {errors.activities[index]?.name?.message}
        </p>
      ) : null}
      {errors.activities?.[index]?.start_time?.message ? (
        <p className="mt-1 text-xs font-medium text-danger">
          {errors.activities[index]?.start_time?.message}
        </p>
      ) : null}
    </div>
  );
}
