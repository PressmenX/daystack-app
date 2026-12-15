import type { DragEndEvent } from '@dnd-kit/core';
import {
  closestCenter,
  DndContext,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  TimelineEmptyState,
  TimelineErrorState,
  TimelineLoadingState,
} from './StateView';
import { UI_MESSAGES } from '../../../constants/messages';
import type { Activity, RoutineWorkspaceMode } from '../routine.types';
import { useActivityDragSensors } from '../hooks/useActivityDragSensors';
import { ActivityTimelineItem } from './ActivityTimelineItem';
import { TimelineActions } from './TimelineActions';

interface ActivityTimelineProps {
  activities: Activity[];
  draftActivities: Activity[];
  selectedIds: Set<string>;
  isLoading: boolean;
  error: string | null;
  mode: RoutineWorkspaceMode;
  onEnterEdit: () => void;
  onRetry: () => void;
  onAdd: () => void;
  onOpenDetails: (activity: Activity) => void;
  onToggleCompletion: (activity: Activity) => Promise<boolean>;
  onSelect: (activityId: string) => void;
  onDragEnd: (event: DragEndEvent) => void;
}

export function ActivityTimeline({
  activities,
  draftActivities,
  selectedIds,
  isLoading,
  error,
  mode,
  onEnterEdit,
  onRetry,
  onAdd,
  onOpenDetails,
  onToggleCompletion,
  onSelect,
  onDragEnd,
}: ActivityTimelineProps) {
  const sensors = useActivityDragSensors();
  const isEditMode = mode === 'edit';
  const timelineActivities = isEditMode ? draftActivities : activities;
  const firstPendingId =
    timelineActivities.find((item) => !item.is_completed)?.id ?? null;

  return (
    <section
      aria-label={UI_MESSAGES.DASHBOARD.ROUTINE_SECTION_TITLE}
      className="flex flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-headline text-sm leading-5 font-semibold text-content lg:hidden">
          Rutinitas Hari Ini
        </h2>
        <TimelineActions
          isEditMode={isEditMode}
          onEnterEdit={onEnterEdit}
          onAdd={onAdd}
        />
      </div>

      {isLoading ? <TimelineLoadingState isEditMode={isEditMode} /> : null}

      {!isLoading && error ? (
        <TimelineErrorState message={error} onRetry={onRetry} />
      ) : null}

      {!isLoading && !error && activities.length === 0 ? (
        <TimelineEmptyState onAddFirst={onAdd} />
      ) : null}

      {!isLoading && !error && activities.length > 0 ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          autoScroll={false}
          onDragEnd={onDragEnd}
        >
          <SortableContext
            items={timelineActivities.map((item) => item.id)}
            strategy={verticalListSortingStrategy}
          >
            <ol className="relative flex flex-col list-none p-0 pb-24">
              {timelineActivities.map((activity, index) => (
                <ActivityTimelineItem
                  key={activity.id}
                  activity={activity}
                  isFirst={index === 0}
                  isLast={index === timelineActivities.length - 1}
                  previousIsCompleted={
                    index > 0 && timelineActivities[index - 1].is_completed
                  }
                  isNext={activity.id === firstPendingId}
                  isSelected={selectedIds.has(activity.id)}
                  mode={mode}
                  onSelect={onSelect}
                  onOpenDetails={onOpenDetails}
                  onToggleCompletion={onToggleCompletion}
                />
              ))}
            </ol>
          </SortableContext>
        </DndContext>
      ) : null}

    </section>
  );
}
