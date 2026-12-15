import { Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { UI_MESSAGES } from '../../../constants/messages';
import type { Activity, RoutineProgress } from '../routine.types';

const PROGRESS_ANIMATION_DURATION_MS = 500;

interface ProgressCardProps {
  idPrefix: string;
  activities: Activity[];
  progress: RoutineProgress;
  isLoading: boolean;
}

export function ProgressCard({
  idPrefix,
  activities,
  progress,
  isLoading,
}: ProgressCardProps) {
  const { completedCount, totalCount, percentage, remainingCount } = progress;
  const isAllCompleted = totalCount > 0 && remainingCount === 0;
  const [animatedPercentage, setAnimatedPercentage] = useState(percentage);
  const animatedPercentageRef = useRef(percentage);
  const firstPendingIndex = activities.findIndex((activity) => !activity.is_completed);
  const sectionClass = `relative flex w-full flex-col gap-1.5 border-b border-outline-variant/80 bg-surface/95 px-4 pt-2.5 pb-5 shadow-sm transition-all duration-250 lg:rounded-2xl lg:border lg:p-4 lg:pb-8 ${
    isAllCompleted ? 'border-primary/40 bg-primary-container' : ''
  }`;

  useEffect(() => {
    const startPercentage = animatedPercentageRef.current;
    const startedAt = performance.now();
    let animationFrame = 0;

    function animatePercentage(now: number): void {
      const progress = Math.min(
        (now - startedAt) / PROGRESS_ANIMATION_DURATION_MS,
        1,
      );
      const easedProgress = 1 - (1 - progress) ** 3;
      const nextPercentage = Math.round(
        startPercentage + (percentage - startPercentage) * easedProgress,
      );

      animatedPercentageRef.current = nextPercentage;
      setAnimatedPercentage(nextPercentage);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animatePercentage);
      }
    }

    animationFrame = requestAnimationFrame(animatePercentage);
    return () => cancelAnimationFrame(animationFrame);
  }, [percentage]);

  if (isLoading) {
    return (
      <section
        aria-label={UI_MESSAGES.DASHBOARD.ROUTINE_SECTION_TITLE}
        aria-busy="true"
        className={sectionClass}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="skeleton h-4 w-36 rounded" />
          <div className="skeleton h-4 w-24 rounded-full" />
        </div>
        <div
          id={`${idPrefix}-bar`}
          className="skeleton h-2 w-full rounded-full"
        />
      </section>
    );
  }

  return (
    <section
      id={`${idPrefix}-section`}
      aria-label="Ringkasan progres Global Routines"
      className={sectionClass}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">
          <h2 className="shrink-0 font-label text-xs leading-4 font-semibold text-content">
            {UI_MESSAGES.DASHBOARD.ROUTINE_SECTION_TITLE}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span
            className={`whitespace-nowrap font-body text-xs leading-4 tabular-nums ${
              isAllCompleted ? 'text-brand' : 'text-muted-ink'
            }`}
          >
            {completedCount}/{totalCount} Selesai
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-label text-[10px] leading-3 tabular-nums ${
              isAllCompleted
                ? 'bg-brand text-brand-content shadow-sm'
                : 'bg-primary-container text-brand'
            }`}
          >
            {isAllCompleted ? <Check aria-hidden="true" className="h-3 w-3" /> : null}
            {animatedPercentage}%
          </span>
        </div>
      </div>

      <div
        id={`${idPrefix}-bar`}
        role="progressbar"
        aria-label={UI_MESSAGES.DASHBOARD.ROUTINE_SECTION_TITLE}
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`relative grid w-full overflow-hidden rounded-full transition-[gap] duration-500 ease-out ${
          isAllCompleted ? 'gap-0' : 'gap-1.5'
        }`}
        style={{
          gridTemplateColumns: `repeat(${Math.max(activities.length, 1)}, minmax(0, 1fr))`,
        }}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-full bg-linear-to-r from-brand via-[#0e9f75] to-brand shadow-sm ring-2 ring-brand/20 transition-opacity duration-500 ${
            isAllCompleted ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {activities.length > 0
          ? activities.map((activity, index) => (
              <span
                key={activity.id}
                aria-hidden="true"
                className={`relative h-2 overflow-hidden transition-[background-color,border-radius] duration-500 ${
                  isAllCompleted
                    ? 'rounded-none bg-transparent'
                    : index === firstPendingIndex
                      ? 'rounded-full border border-warning/60 bg-tertiary-container'
                      : 'rounded-full bg-surface-variant'
                }`}
              >
                <span
                  className={`absolute inset-0 origin-left transition-[transform,background-color] duration-500 ease-out ${
                    isAllCompleted ? 'bg-transparent' : 'bg-brand'
                  }`}
                  style={{
                    transform: activity.is_completed ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </span>
            ))
          : <span aria-hidden="true" className="relative h-2 rounded-full bg-surface-variant" />}
      </div>
    </section>
  );
}
