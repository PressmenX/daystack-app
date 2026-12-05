import { Clock, GripVertical, Plus, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useFieldArray, useForm } from "react-hook-form";
import type { UseFormRegister } from "react-hook-form";
import { UI_MESSAGES } from "../../../constants/messages";
import { useModalHistory } from "../../../common/useModalHistory";
import type { Activity, ActivityFormValues } from "../routine.types";
import type { BulkActivityFormValues } from "../routine.types";
import { ActivityFormActions } from "./ActivityFormActions";
import { ActivityFormFields } from "./ActivityFormFields";

interface SortableActivityRowProps {
  id: string;
  index: number;
  itemCount: number;
  register: UseFormRegister<BulkActivityFormValues>;
  onRemove: (index: number) => void;
}

function SortableActivityRow({
  id,
  index,
  itemCount,
  register,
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
      className={`grid grid-cols-[minmax(0,1fr)_6rem_2rem_2rem] items-center gap-1 sm:grid-cols-[minmax(0,1fr)_6.5rem_2.25rem_2.25rem] sm:gap-1.5 ${
        isDragging ? "relative z-10" : ""
      }`}
    >
      <input
        id={`activity-name-${index}`}
        type="text"
        aria-label={`${UI_MESSAGES.ACTIVITY.NAME_LABEL} ${index + 1}`}
        placeholder={UI_MESSAGES.ACTIVITY.NAME_PLACEHOLDER}
        className="input input-bordered input-sm 
         border-border bg-surface-subtle/70 px-3 text-sm text-content focus:border-brand focus:bg-surface focus:outline-none"
        {...register(`activities.${index}.name`, {
          required: UI_MESSAGES.ACTIVITY.NAME_REQUIRED,
          validate: (value) =>
            value.trim().length > 0 || UI_MESSAGES.ACTIVITY.NAME_REQUIRED,
          maxLength: {
            value: 120,
            message: UI_MESSAGES.ACTIVITY.NAME_MAX,
          },
        })}
      />
      <div className="relative min-w-0">
        <Clock className="pointer-events-none absolute left-2.5 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 text-content-disabled sm:left-3 sm:h-4 sm:w-4" />
        <input
          id={`activity-start-time-${index}`}
          type="time"
          aria-label={`${UI_MESSAGES.ACTIVITY.START_TIME_LABEL} ${index + 1}`}
          className="input input-sm input-bordered border-border bg-surface-subtle/70 pl-8 pr-1 text-xs text-content focus:border-brand focus:bg-surface focus:outline-none sm:pl-9 sm:pr-3 sm:text-sm"
          {...register(`activities.${index}.start_time`)}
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
  );
}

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

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<BulkActivityFormValues>({
    defaultValues: {
      name: "",
      start_time: "",
      activities: [{ name: "", start_time: "" }],
    },
  });

  const { fields, append, move, remove } = useFieldArray({
    control,
    name: "activities",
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

  useEffect(() => {
    if (open) {
      if (editingActivity) {
        reset({
          name: editingActivity.name,
          start_time: editingActivity.start_time
            ? editingActivity.start_time.slice(0, 5)
            : "",
          activities: [
            {
              name: editingActivity.name,
              start_time: editingActivity.start_time?.slice(0, 5) ?? "",
            },
          ],
        });
      } else {
        reset({
          name: "",
          start_time: "",
          activities: [{ name: "", start_time: "" }],
        });
      }
    }
  }, [editingActivity, open, reset]);

  if (!open) {
    return null;
  }

  async function handleFormSubmit(
    values: BulkActivityFormValues,
  ): Promise<void> {
    const ok = isEditing
      ? await onSubmitValues({
          name: values.name,
          start_time: values.start_time,
        })
      : await onSubmitManyValues(values.activities);
    if (ok) {
      onClose();
    }
  }

  async function handleToggleCompletion(): Promise<void> {
    if (!editingActivity) {
      return;
    }
    const updated = await onToggleCompletion(editingActivity);
    if (updated) {
      onClose();
    }
  }

  function handleActivityDragEnd(event: DragEndEvent): void {
    if (!event.over || event.active.id === event.over.id) {
      return;
    }

    const activeIndex = fields.findIndex(
      (field) => field.id === event.active.id,
    );
    const overIndex = fields.findIndex((field) => field.id === event.over?.id);
    if (activeIndex !== -1 && overIndex !== -1) {
      move(activeIndex, overIndex);
    }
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
              ? UI_MESSAGES.ACTIVITY.MODAL_EDIT_TITLE
              : UI_MESSAGES.ACTIVITY.MODAL_ADD_TITLE}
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

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="space-y-4"
          noValidate
        >
          {isEditing ? (
            <>
              <ActivityFormFields
                register={register}
                setValue={(field, value) => setValue(field, value)}
                errors={errors}
                startTimeValue={watch("start_time")}
              />
              <ActivityFormActions
                editingActivity={editingActivity}
                isSubmitting={isSubmitting}
                onToggleCompletion={() => void handleToggleCompletion()}
                onRequestDelete={() => {
                  if (editingActivity) {
                    const activity = editingActivity;
                    onClose();
                    window.addEventListener(
                      "popstate",
                      () => onRequestDelete(activity),
                      { once: true },
                    );
                  }
                }}
                onClose={onClose}
              />
            </>
          ) : (
            <>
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
                onDragEnd={handleActivityDragEnd}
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
                        onRemove={(itemIndex) => remove(itemIndex)}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>

              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => append({ name: "", start_time: "" })}
                  disabled={fields.length >= 10}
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
                  <span>{isSubmitting ? "Menambahkan..." : "Tambah"}</span>
                </button>
              </div>
            </>
          )}
        </form>
      </div>
      <div
        className="modal-backdrop bg-neutral/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
    </div>
  );
}
