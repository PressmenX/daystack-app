
interface ModeInfoPopupProps {
  message: string;
}

export function ModeInfoPopup({ message }: ModeInfoPopupProps) {
  return (
    <div>
      <div
        role="status"
        data-mode-control
        className="w-full rounded-none border-0 border-b border-border/80 bg-surface-subtle px-4 py-2 text-info backdrop-blur-md sm:px-6 lg:px-8"
      >
        <p className="min-w-0 text-xs font-medium leading-tight sm:text-sm sm:leading-relaxed">
          <span
            aria-hidden="true"
            className="badge badge-info size-4 rounded-full p-0 text-sm font-extrabold leading-none align-middle mr-1"
          >
            !
          </span>
          {message}
        </p>
      </div>
    </div>
  );
}
