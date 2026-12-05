import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import {
  EMAIL_REGEX,
  MAX_USER_NAME_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '../../../constants/appConstants';
import { UI_MESSAGES } from '../../../constants/messages';
import { ROUTES } from '../../../constants/routes';
import type { RegisterCredentials } from '../auth.types';
import { useAuth } from '../useAuth';
import { AuthEmailField } from './AuthEmailField';
import { AuthError } from './AuthError';
import { AuthPasswordField } from './AuthPasswordField';
import { AuthShell } from './AuthShell';

export function RegisterForm() {
  const navigate = useNavigate();
  const {
    register: registerAccount,
    isSubmitting,
    authError,
    clearAuthError,
  } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterCredentials>({
    defaultValues: { name: '', email: '', password: '' },
  });

  async function onSubmit(values: RegisterCredentials): Promise<void> {
    const result = await registerAccount(values);
    if (result.status === 'confirmation-required') {
      navigate(ROUTES.LOGIN, { replace: true });
    }
  }

  return (
    <AuthShell
      title="Buat Akun Baru"
      subtitle="Mulai susun rutinitas harian Anda dengan lebih terarah."
    >
      {authError ? <AuthError message={authError} /> : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <label
            htmlFor="register-name"
            className="mb-1.5 block text-sm font-semibold text-content-secondary"
          >
            Nama Panggilan (Opsional)
          </label>
          <input
            id="register-name"
            type="text"
            autoComplete="name"
            maxLength={MAX_USER_NAME_LENGTH}
            placeholder="Contoh: Budi"
            className="input input-bordered min-h-11.5 w-full rounded-xl border-border bg-surface-subtle/70 text-sm text-content focus:border-brand focus:bg-surface focus:outline-none"
            {...register('name', { onChange: clearAuthError })}
          />
        </div>

        <AuthEmailField
          id="register-email"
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
          id="register-password"
          autoComplete="new-password"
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
          className="btn mt-2 min-h-12 w-full rounded-xl border-none bg-brand text-sm font-semibold text-brand-content hover:bg-brand disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? (
            <span className="loading loading-spinner loading-sm" />
          ) : null}
          <span>{isSubmitting ? 'Mendaftar...' : 'Daftar Sekarang'}</span>
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-content-muted">
        Sudah punya akun?{' '}
        <Link
          to={ROUTES.LOGIN}
          onClick={clearAuthError}
          className="font-semibold text-brand hover:text-brand hover:underline"
        >
          Masuk di sini
        </Link>
      </p>
    </AuthShell>
  );
}
