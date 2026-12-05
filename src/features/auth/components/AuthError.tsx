import { AlertCircle } from 'lucide-react';

interface AuthErrorProps {
  message: string;
}

export function AuthError({ message }: AuthErrorProps) {
  return (
    <div
      role="alert"
      className="alert alert-error mb-5 rounded-2xl border border-danger/20 bg-danger-soft text-danger"
    >
      <AlertCircle className="h-5 w-5 shrink-0 text-danger" />
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
}
