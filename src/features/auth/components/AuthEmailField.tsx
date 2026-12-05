import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';
import { UI_MESSAGES } from '../../../constants/messages';

interface AuthEmailFieldProps {
  id: string;
  error?: FieldError;
  registration: UseFormRegisterReturn;
}

export function AuthEmailField({
  id,
  error,
  registration,
}: AuthEmailFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-content-secondary"
      >
        {UI_MESSAGES.AUTH.EMAIL_LABEL}
      </label>
      <input
        id={id}
        type="email"
        autoComplete="email"
        placeholder={UI_MESSAGES.AUTH.EMAIL_PLACEHOLDER}
        className={`input input-bordered min-h-11.5 w-full rounded-xl bg-surface-subtle/70 text-sm text-content focus:border-brand focus:bg-surface focus:outline-none ${
          error ? 'border-danger' : 'border-border'
        }`}
        {...registration}
      />
      {error ? (
        <p className="mt-1 text-xs font-medium text-danger">{error.message}</p>
      ) : null}
    </div>
  );
}
