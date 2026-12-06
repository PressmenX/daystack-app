import {
  ArrowLeft,
  Calendar,
  Check,
  MoreVertical,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { APP_BRAND_UPPER, APP_VERSION } from "../../../constants/appConstants";
import type { AuthUser } from "../../../common/common.types";
import { AppHeaderAccountMenu } from "./AppHeaderAccountMenu";
import { ModeInfoPopup } from "./ModeInfoPopup";

interface AppHeaderProps {
  dateLabel: string;
  user: AuthUser;
  onLogout: () => Promise<void>;
  isEditMode: boolean;
  selectedCount: number;
  activityCount: number;
  completedCount: number;
  isMutating: boolean;
  onExitEditMode: () => void;
  onCompleteSelected: () => void;
  onDeleteSelected: () => void;
  onCompleteAllActivities: () => void;
  onRequestDeleteAll: () => void;
  onRequestDeleteCompleted: () => void;
}

export function AppHeader({
  dateLabel,
  user,
  onLogout,
  isEditMode,
  selectedCount,
  activityCount,
  completedCount,
  isMutating,
  onExitEditMode,
  onCompleteSelected,
  onDeleteSelected,
  onCompleteAllActivities,
  onRequestDeleteAll,
  onRequestDeleteCompleted,
}: AppHeaderProps) {
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);
  const actionsMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isEditMode) {
      setActionsMenuOpen(false);
    }
  }, [isEditMode]);

  useEffect(() => {
    if (!actionsMenuOpen) {
      return;
    }

    function handleOutsideClick(event: MouseEvent): void {
      if (
        event.target instanceof Node &&
        actionsMenuRef.current &&
        !actionsMenuRef.current.contains(event.target)
      ) {
        setActionsMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        setActionsMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [actionsMenuOpen]);

  return (
    <header className="sticky top-0 z-100">
      <div className="relative z-10 mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 border-b border-border/80 bg-surface-subtle/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
        {isEditMode ? (
          <div className="flex w-full items-center justify-between">
            <button
              type="button"
              data-mode-control
              onClick={onExitEditMode}
              disabled={isMutating}
              aria-label="Keluar dari mode edit"
              title="Keluar dari mode edit"
              className="flex h-11 w-11 items-center justify-center rounded-full text-content-muted transition-colors hover:text-content focus-visible:outline-2 focus-visible:outline-content-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-mode-control
                onClick={onCompleteSelected}
                disabled={selectedCount === 0 || isMutating}
                aria-label="Tandai aktivitas terpilih selesai"
                title="Tandai aktivitas terpilih selesai"
                className="flex size-8 items-center justify-center rounded-full text-content-muted transition-colors hover:text-content focus-visible:outline-2 focus-visible:outline-content-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Check className="h-5 w-5" />
              </button>
              <button
                type="button"
                data-mode-control
                onClick={onDeleteSelected}
                disabled={selectedCount === 0 || isMutating}
                aria-label="Hapus aktivitas terpilih"
                title="Hapus aktivitas terpilih"
                className="flex size-8 items-center justify-center rounded-full text-content-muted transition-colors hover:text-content focus-visible:outline-2 focus-visible:outline-content-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 className="h-5 w-5" />
              </button>
              <div className="relative" ref={actionsMenuRef}>
                <button
                  type="button"
                  data-mode-control
                  onClick={() => setActionsMenuOpen((previous) => !previous)}
                  disabled={isMutating}
                  aria-label="Aksi lainnya"
                  aria-expanded={actionsMenuOpen}
                  aria-controls="routine-edit-actions-menu"
                  title="Aksi lainnya"
                  className={`flex size-8 items-center justify-center rounded-full text-content-muted transition-colors hover:text-content focus-visible:outline-2 focus-visible:outline-content-muted disabled:cursor-not-allowed disabled:opacity-40 ${actionsMenuOpen ? "bg-surface-muted/70" : ""}`}
                >
                  <MoreVertical className="h-5 w-5" />
                </button>
                {actionsMenuOpen ? (
                  <div
                    id="routine-edit-actions-menu"
                    role="menu"
                    aria-label="Aksi rutinitas"
                    className="absolute right-2 top-8 z-50 mt-2 w-64 max-w-[calc(90vw-2rem)] rounded-xl border border-border bg-surface p-1.5 shadow-lg"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setActionsMenuOpen(false);
                        onCompleteAllActivities();
                      }}
                      disabled={activityCount === 0 || isMutating}
                      className="flex min-h-9 w-full items-center rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-content transition-colors hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Tandai Selesai Semua
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setActionsMenuOpen(false);
                        onRequestDeleteAll();
                      }}
                      disabled={activityCount === 0 || isMutating}
                      className="flex min-h-9 w-full items-center rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-danger transition-colors hover:bg-danger-soft disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Hapus semua
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setActionsMenuOpen(false);
                        onRequestDeleteCompleted();
                      }}
                      disabled={completedCount === 0 || isMutating}
                      className="flex min-h-9 w-full items-center rounded-lg px-2.5 py-1.5 text-left text-xs font-medium leading-snug text-danger transition-colors hover:bg-danger-soft disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Hapus semua tugas yang sudah selesai
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex size-8 shrink-0 items-center justify-center  bg-brand text-brand-content shadow-sm rounded-md">
                  <img
                    src="/icon-192x192.png"
                    alt="Logo Daystack"
                    className="h-full w-full rounded-2xl object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-bold tracking-[0.14em] text-brand">
                      {APP_BRAND_UPPER}
                    </p>
                    <span className="badge badge-outline badge-xs text-[10px] font-semibold text-content-disabled">
                      {APP_VERSION}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-semibold text-content-muted">
                    <Calendar className="h-3.5 w-3.5 text-warning" />
                    <span>{dateLabel}</span>
                  </div>
                </div>
              </div>
            </div>

            <AppHeaderAccountMenu user={user} onLogout={onLogout} />
          </>
        )}
      </div>
      {isEditMode ? (
        <ModeInfoPopup message="Mode edit aktif. Pilih aktivitas melalui titik timeline, lalu tahan dan geser pegangan titik enam untuk mengatur urutan." />
      ) : null}
    </header>
  );
}
