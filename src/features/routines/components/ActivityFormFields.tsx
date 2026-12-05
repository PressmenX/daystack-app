import { Clock } from 'lucide-react';
import type {
  FieldErrors,
  UseFormRegister,
} from 'react-hook-form';
import { UI_MESSAGES } from '../../../constants/messages';
import type { ActivityFormValues } from '../routine.types';
import {
  ACTIVITY_NAME_VALIDATION,
  ACTIVITY_START_TIME_VALIDATION,
} from '../activityFormValidation';

interface ActivityFormFieldsProps {
  register: UseFormRegister<ActivityFormValues>;
  setValue: (field: 'start_time', value: string) => void;
  errors: FieldErrors<ActivityFormValues>;
  startTimeValue: string;
}

export function ActivityFormFields({
  register,
  setValue,
  errors,
  startTimeValue,
}: ActivityFormFieldsProps) {
  return (
    <>
      <div>
        <label
          htmlFor="activity-name"
          className="mb-1.5 block text-xs font-semibold text-content-secondary"
        >
          {UI_MESSAGES.ACTIVITY.NAME_LABEL}
        </label>
        <input
          id="activity-name"
          type="text"
          placeholder={UI_MESSAGES.ACTIVITY.NAME_PLACEHOLDER}
          className={`input input-bordered min-h-11.5 w-full rounded-xl bg-surface-subtle/70 text-sm text-content focus:border-brand focus:bg-surface focus:outline-none ${
            errors.name ? 'border-danger' : 'border-border'
          }`}
          {...register('name', ACTIVITY_NAME_VALIDATION)}
        />
        {errors.name ? (
          <p className="mt-1 text-xs font-medium text-danger">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="activity-start-time"
            className="text-xs font-semibold text-content-secondary"
          >
            {UI_MESSAGES.ACTIVITY.START_TIME_LABEL}
          </label>
          {startTimeValue ? (
            <button
              type="button"
              onClick={() => setValue('start_time', '')}
              className="text-xs font-semibold text-content-muted hover:text-content-secondary"
            >
              Hapus jam
            </button>
          ) : null}
        </div>
        <div className="relative">
          <Clock className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-content-disabled" />
          <input
            id="activity-start-time"
            type="time"
            className="input input-bordered min-h-11.5 w-full rounded-xl border-border bg-surface-subtle/70 pl-10 text-sm text-content focus:border-brand focus:bg-surface focus:outline-none"
            {...register('start_time', ACTIVITY_START_TIME_VALIDATION)}
          />
        </div>
        <p className="mt-1.5 text-xs text-content-muted">
          Hanya sebagai penanda waktu pada timeline.
        </p>
      </div>
    </>
  );
}
