import { Eye, EyeOff } from 'lucide-react';
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';
import { UI_MESSAGES } from '../../../constants/messages';

interface AuthPasswordFieldProps {
  id: string;
  autoComplete: string;
  registration: UseFormRegisterReturn;
  passwordError: FieldError | undefined;
  showPassword: boolean;
  onToggle: () => void;
}

export function AuthPasswordField({
  id,
  autoComplete,
  registration,
  passwordError,
  showPassword,
  onToggle,
}: AuthPasswordFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-content-secondary"
      >
        {UI_MESSAGES.AUTH.PASSWORD_LABEL}
      </label>
      <div className="relative">
        <input
          id={id}
          type={showPassword ? 'text' : 'password'}
          autoComplete={autoComplete}
          placeholder={UI_MESSAGES.AUTH.PASSWORD_PLACEHOLDER}
          className={`input input-bordered min-h-11.5 w-full rounded-xl bg-surface-subtle/70 pr-12 text-sm text-content focus:border-brand focus:bg-surface focus:outline-none ${
            passwordError ? 'border-danger' : 'border-border'
          }`}
          {...registration}
        />
        <button
          type="button"
          onClick={onToggle}
          aria-label={
            showPassword
              ? UI_MESSAGES.AUTH.HIDE_PASSWORD
              : UI_MESSAGES.AUTH.SHOW_PASSWORD
          }
          className="absolute right-1 top-1/2 flex min-h-10 min-w-10 -translate-y-1/2 items-center justify-center rounded-lg text-content-disabled hover:text-content-secondary"
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </button>
      </div>
      {passwordError ? (
        <p className="mt-1 text-xs font-medium text-danger">
          {passwordError.message}
        </p>
      ) : null}
    </div>
  );
}
