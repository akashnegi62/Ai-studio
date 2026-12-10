import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { LogOut, User } from 'lucide-react';
import { EASE_OUT } from './Primitives';

export function AccountPopover({
  email,
  triggerRef,
  onClose,
  onAccount,
  onLogout,
}: {
  name?: string;
  email: string;
  role?: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onAccount: () => void;
  onLogout: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !triggerRef.current?.contains(target)) {
        onClose();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [triggerRef, onClose]);

  return (
    <motion.div
      ref={panelRef}
      role="menu"
      aria-label="Account menu"
      initial={{ opacity: 0, y: -8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.97 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
      className="fixed left-3 right-3 top-[74px] z-50 rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-2.5 text-[var(--foreground)] shadow-[var(--fy-pop)] sm:absolute sm:left-auto sm:right-0 sm:top-14 sm:w-[260px]"
    >
      <div className="rounded-[12px] bg-[var(--muted)] px-3 py-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--fy-faint)]">
          Signed in as
        </p>
        <p className="mt-0.5 truncate text-[13.5px] font-medium text-[var(--foreground)]">{email}</p>
      </div>

      <div className="my-1.5 border-t border-[var(--border)]" />

      <div className="grid gap-1">
        <button
          type="button"
          role="menuitem"
          onClick={onAccount}
          className="fy-focus flex w-full items-center gap-2.5 rounded-[12px] px-3 py-2.5 text-left text-[14px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
        >
          <User className="h-4 w-4 text-[var(--muted-foreground)]" strokeWidth={1.8} />
          <span>Account</span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={onLogout}
          className="fy-focus flex w-full items-center gap-2.5 rounded-[12px] px-3 py-2.5 text-left text-[14px] font-medium text-[var(--fy-rose)] transition-colors hover:bg-[var(--fy-rose-bg)]"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.8} />
          <span>Logout</span>
        </button>
      </div>
    </motion.div>
  );
}
