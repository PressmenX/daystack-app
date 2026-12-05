import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ActivityFormActions } from './ActivityFormActions';
import { ActivityFormFields } from './ActivityFormFields';
import type { Activity, ActivityFormValues } from '../routine.types';

interface ActivityEditFormProps {
  activity: Activity;
  isSubmitting: boolean;
  onSubmit: (values: ActivityFormValues) => Promise<boolean>;
  onToggleCompletion: (activity: Activity) => Promise<boolean>;
  onRequestDelete: (activity: Activity) => void;
  onClose: () => void;
}

export function ActivityEditForm({
  activity,
  isSubmitting,
  onSubmit,
  onToggleCompletion,
  onRequestDelete,
  onClose,
}: ActivityEditFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ActivityFormValues>({
    defaultValues: { name: '', start_time: '' },
  });

  useEffect(() => {
    reset({
      name: activity.name,
      start_time: activity.start_time?.slice(0, 5) ?? '',
    });
  }, [activity, reset]);

  async function handleFormSubmit(values: ActivityFormValues): Promise<void> {
    const saved = await onSubmit(values);
    if (saved) {
      onClose();
    }
  }

  async function handleToggleCompletion(): Promise<void> {
    const updated = await onToggleCompletion(activity);
    if (updated) {
      onClose();
    }
  }

  function handleRequestDelete(): void {
    onClose();
    window.addEventListener(
      'popstate',
      () => onRequestDelete(activity),
      { once: true },
    );
  }

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-4"
      noValidate
    >
      <ActivityFormFields
        register={register}
        setValue={(field, value) => setValue(field, value)}
        errors={errors}
        startTimeValue={watch('start_time')}
      />
      <ActivityFormActions
        editingActivity={activity}
        isSubmitting={isSubmitting}
        onToggleCompletion={() => void handleToggleCompletion()}
        onRequestDelete={handleRequestDelete}
        onClose={onClose}
      />
    </form>
  );
}
