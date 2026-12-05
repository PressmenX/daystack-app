import { Plus } from 'lucide-react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useFieldArray, useForm } from 'react-hook-form';
import { UI_MESSAGES } from '../../../constants/messages';
import type { ActivityFormValues, BulkActivityFormValues } from '../routine.types';
import { MAX_ACTIVITIES_PER_FORM } from '../activityFormValidation';
import { SortableActivityRow } from './SortableActivityRow';

interface ActivityCreateFormProps {
  isSubmitting: boolean;
  onSubmit: (values: ActivityFormValues[]) => Promise<boolean>;
  onClose: () => void;
}

export function ActivityCreateForm({
  isSubmitting,
  onSubmit,
  onClose,
}: ActivityCreateFormProps) {
  const { handleSubmit, control, register } = useForm<BulkActivityFormValues>({
    defaultValues: {
      name: '',
      start_time: '',
      activities: [{ name: '', start_time: '' }],
    },
  });
  const { fields, append, move, remove } = useFieldArray({
    control,
    name: 'activities',
  });
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 140, tolerance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  async function handleFormSubmit(values: BulkActivityFormValues): Promise<void> {
    const saved = await onSubmit(values.activities);
    if (saved) {
      onClose();
    }
  }

  function handleDragEnd(event: DragEndEvent): void {
    if (!event.over || event.active.id === event.over.id) {
      return;
    }
    const activeIndex = fields.findIndex((field) => field.id === event.active.id);
    const overIndex = fields.findIndex((field) => field.id === event.over?.id);
    if (activeIndex !== -1 && overIndex !== -1) {
      move(activeIndex, overIndex);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-4"
      noValidate
    >
      <div className="grid grid-cols-[minmax(0,1fr)_6rem_2rem_2rem] items-center gap-1 sm:grid-cols-[minmax(0,1fr)_6.5rem_2.25rem_2.25rem] sm:gap-1.5">
        <span className="min-w-0 whitespace-nowrap text-xs font-semibold text-content-secondary">
          {UI_MESSAGES.ACTIVITY.NAME_LABEL}
        </span>
        <span
          className="whitespace-nowrap text-xs font-semibold text-content-secondary"
          title={UI_MESSAGES.ACTIVITY.START_TIME_LABEL}
        >
          {UI_MESSAGES.ACTIVITY.START_TIME_LABEL}
        </span>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={fields.map((field) => field.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2.5">
            {fields.map((field, index) => (
              <SortableActivityRow
                key={field.id}
                id={field.id}
                index={index}
                itemCount={fields.length}
                register={register}
                onRemove={remove}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={() => append({ name: '', start_time: '' })}
          disabled={fields.length >= MAX_ACTIVITIES_PER_FORM}
          aria-label="Tambah aktivitas"
          className="flex min-h-11 w-12 items-center justify-center rounded-xl border border-brand/40 bg-surface text-brand hover:bg-brand/10 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <div className="modal-action mt-3 flex gap-2.5">
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="btn min-h-11 flex-1 rounded-xl border-border bg-surface text-content-secondary hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-50"
        >
          {UI_MESSAGES.ACTIVITY.CANCEL}
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn min-h-11 flex-1 rounded-xl border-none bg-neutral text-neutral-content hover:bg-neutral disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? (
            <span className="loading loading-spinner loading-sm" />
          ) : null}
          <span>{isSubmitting ? 'Menambahkan...' : 'Tambah'}</span>
        </button>
      </div>
    </form>
  );
}
