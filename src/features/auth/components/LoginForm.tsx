import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import {
  EMAIL_REGEX,
  MIN_PASSWORD_LENGTH,
} from '../../../constants/appConstants';
import { UI_MESSAGES } from '../../../constants/messages';
import { ROUTES } from '../../../constants/routes';
import type { LoginCredentials } from '../auth.types';
import { useAuth } from '../useAuth';
import { AuthEmailField } from './AuthEmailField';
import { AuthError } from './AuthError';
import { AuthPasswordField } from './AuthPasswordField';
import { AuthShell } from './AuthShell';

export function LoginForm() {
  const { login, isSubmitting, authError, clearAuthError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginCredentials>({
    defaultValues: { email: '', password: '' },
  });

  async function onSubmit(values: LoginCredentials): Promise<void> {
    await login(values);
  }

  return (
    <AuthShell
      title="Masuk ke Daystack"
      subtitle="Lanjutkan rangkaian rutinitas harian Anda hari ini."
    >
      {authError ? <AuthError message={authError} /> : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <AuthEmailField
          id="login-email"
          error={errors.email}
          registration={register('email', {
            required: UI_MESSAGES.AUTH.EMAIL_REQUIRED,
            pattern: {
              value: EMAIL_REGEX,
              message: UI_MESSAGES.AUTH.EMAIL_INVALID,
            },
            onChange: clearAuthError,
          })}
        />
        <AuthPasswordField
          id="login-password"
          autoComplete="current-password"
          registration={register('password', {
            required: UI_MESSAGES.AUTH.PASSWORD_REQUIRED,
            minLength: {
              value: MIN_PASSWORD_LENGTH,
              message: UI_MESSAGES.AUTH.PASSWORD_MIN,
            },
            onChange: clearAuthError,
          })}
          passwordError={errors.password}
          showPassword={showPassword}
          onToggle={() => setShowPassword((previous) => !previous)}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn mt-2 min-h-12 w-full rounded-xl border-none bg-neutral text-sm font-semibold text-neutral-content hover:bg-neutral disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? (
            <span className="loading loading-spinner loading-sm" />
          ) : null}
          <span>{isSubmitting ? 'Masuk...' : 'Masuk'}</span>
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-content-muted">
        Belum punya akun?{' '}
        <Link
          to={ROUTES.REGISTER}
          onClick={clearAuthError}
          className="font-semibold text-brand hover:text-brand hover:underline"
        >
          Daftar di sini
        </Link>
      </p>
    </AuthShell>
  );
}
