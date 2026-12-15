import { LogOut } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { APP_VERSION } from '../../../constants/appConstants';
import type { AuthUser } from '../../../common/common.types';

interface AppHeaderAccountMenuProps {
  user: AuthUser;
  onLogout: () => Promise<void>;
}

export function AppHeaderAccountMenu({
  user,
  onLogout,
}: AppHeaderAccountMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent): void {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div className="relative shrink-0" ref={menuRef}>
      <button
        type="button"
        onClick={() => setMenuOpen((previous) => !previous)}
        aria-label="Akun"
        aria-expanded={menuOpen}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-brand-content transition-transform hover:opacity-95 active:scale-95"
      >
        <span className="font-headline text-sm font-semibold">{user.name[0]}</span>
      </button>

      {menuOpen ? (
        <div className="fixed z-100 right-6 mt-2 w-64 rounded-2xl rounded-tr-none border border-border bg-surface p-3 shadow-lg">
          <div className="border-b border-surface-muted px-2 pb-2.5">
            <p className="truncate text-sm font-semibold text-content">
              {user.name}
            </p>
            <p className="truncate text-xs text-content-muted">{user.email}</p>
          </div>
          <div className="mt-2 px-2.5 text-[11px] font-medium text-content-disabled">
            Versi aplikasi v{APP_VERSION}
          </div>
          <button
            type="button"
            onClick={async () => {
              setMenuOpen(false);
              await onLogout();
            }}
            className="mt-2 flex min-h-11 w-full items-center gap-2.5 rounded-xl px-2.5 text-sm font-medium text-danger transition-colors hover:bg-danger-soft"
          >
            <LogOut className="h-4 w-4" />
            <span>Keluar</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
