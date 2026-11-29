import { UI_MESSAGES } from "../../../constants/messages";
import type { RoutineProgress } from "../routine.types";

interface ProgressCardProps {
  progress: RoutineProgress;
  isMutating: boolean;
  onClearAll: () => void;
  isLoading: boolean;
}

export function ProgressCard({
  progress,
  isMutating,
  onClearAll,
  isLoading,
}: ProgressCardProps) {
  const { completedCount, totalCount, percentage, remainingCount } = progress;

  const isAllCompleted = totalCount > 0 && remainingCount === 0;
  const cardClass = `relative overflow-hidden rounded-2xl border border-border/80 p-3 shadow-sm transition-colors sm:p-4 ${
    isAllCompleted ? "bg-brand" : "bg-surface"
  }`;

  if (isLoading) {
    return (
      <section
        aria-label={UI_MESSAGES.DASHBOARD.PROGRESS_KICKER}
        aria-busy="true"
        className={cardClass}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-brand/10"
        />
        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <div className="skeleton h-3 w-28 rounded" />
            <div className="skeleton h-3 w-16 rounded" />
          </div>
          <div className="skeleton mt-3 h-5 w-full rounded-full" />
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label={UI_MESSAGES.DASHBOARD.PROGRESS_KICKER}
      className={cardClass}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-brand/10"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <p
            className={`text-xs font-bold tracking-[0.12em] ${
              isAllCompleted ? "text-white/70" : "text-content-muted"
            }`}
          >
            {UI_MESSAGES.DASHBOARD.PROGRESS_KICKER}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <span
              className={`whitespace-nowrap text-xs font-semibold tabular-nums ${
                isAllCompleted ? "text-white" : "text-content-secondary"
              }`}
            >
              {completedCount}/{totalCount} {UI_MESSAGES.DASHBOARD.COMPLETED_LABEL}
            </span>
          </div>
        </div>

        <div
          role="progressbar"
          aria-label={UI_MESSAGES.DASHBOARD.PROGRESS_KICKER}
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          className={`relative mt-3 h-5 overflow-hidden rounded-full ${
            isAllCompleted ? "bg-white/25" : "bg-brand/15"
          }`}
        >
          <div
            aria-hidden="true"
            className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-300 ${
              isAllCompleted ? "bg-white" : "bg-brand"
            }`}
            style={{ width: `${percentage}%` }}
          />
          <span
            aria-hidden="true"
            className={`absolute inset-0 flex items-center justify-center whitespace-nowrap text-[11px] font-bold tabular-nums ${
              isAllCompleted || percentage <= 50 ? "text-brand" : "text-white"
            }`}
          >
            {percentage}%
          </span>
        </div>

        {isAllCompleted ? (
          <div className="mt-2 flex justify-center">
            <button
              type="button"
              onClick={onClearAll}
              disabled={isMutating}
              className="btn btn-xs min-h-7 rounded-lg border border-white bg-transparent px-2 text-white shadow-none hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isMutating
                ? "Menghapus..."
                : UI_MESSAGES.DASHBOARD.CLEAR_ALL}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
