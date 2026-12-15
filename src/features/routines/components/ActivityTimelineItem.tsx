import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Activity, RoutineWorkspaceMode } from '../routine.types';
import { ActivityTimelineCard } from './ActivityTimelineCard';
import { ActivityTimelineNode } from './ActivityTimelineNode';

interface ActivityTimelineItemProps {
  activity: Activity;
  isFirst: boolean;
  isLast: boolean;
  previousIsCompleted: boolean;
  isNext: boolean;
  isSelected: boolean;
  mode: RoutineWorkspaceMode;
  onSelect: (activityId: string) => void;
  onOpenDetails: (activity: Activity) => void;
  onToggleCompletion: (activity: Activity) => Promise<boolean>;
}

export function ActivityTimelineItem({
  activity,
  isFirst,
  isLast,
  previousIsCompleted,
  isNext,
  isSelected,
  mode,
  onSelect,
  onOpenDetails,
  onToggleCompletion,
}: ActivityTimelineItemProps) {
  const isEditMode = mode === 'edit';
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: activity.id, disabled: !isEditMode });
  const rowBackground = isEditMode
    ? ''
    : activity.is_completed
      ? 'bg-linear-to-r from-transparent via-primary-container/65 to-transparent'
      : isNext
        ? 'bg-linear-to-r from-transparent via-tertiary-container/85 to-transparent'
        : '';

  return (
    <li
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={`relative grid grid-cols-[28px_1fr] items-stretch gap-3 ${
        isDragging ? 'z-20 opacity-50' : 'z-10'
      } ${rowBackground}`}
    >
      <div className="relative flex items-center justify-center">
        {!isFirst ? (
          <span
            aria-hidden="true"
            className={`absolute left-1/2 top-0 h-1/2 w-0.5 -translate-x-1/2 ${
              previousIsCompleted ? 'bg-primary' : 'bg-outline-variant'
            }`}
          />
        ) : null}
        {!isLast ? (
          <span
            aria-hidden="true"
            className={`absolute bottom-0 left-1/2 top-1/2 w-0.5 -translate-x-1/2 ${
              activity.is_completed ? 'bg-primary' : 'bg-outline-variant'
            }`}
          />
        ) : null}
        <ActivityTimelineNode
          isEditMode={isEditMode}
          isSelected={isSelected}
          isCompleted={activity.is_completed}
          isNext={isNext}
          activityName={activity.name}
          onSelect={() => onSelect(activity.id)}
        />
      </div>

      <ActivityTimelineCard
        activity={activity}
        isEditMode={isEditMode}
        isSelected={isSelected}
        isNext={isNext}
        isDragging={isDragging}
        dragAttributes={attributes}
        dragListeners={listeners}
        onOpenDetails={onOpenDetails}
        onToggleCompletion={onToggleCompletion}
      />

    </li>
  );
}
