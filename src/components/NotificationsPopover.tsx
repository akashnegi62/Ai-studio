import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { CheckCheck } from 'lucide-react';
import { PEOPLE, type NotificationItem, type ViewId } from '../data/workspaceData';
import { Avatar, EASE_OUT } from './Primitives';

export function NotificationsPopover({
  notes,
  bellRef,
  onClose,
  onReadAll,
  onOpen,
}: {
  notes: NotificationItem[];
  bellRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onReadAll: () => void;
  onOpen: (item: NotificationItem) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !bellRef.current?.contains(target)) {
        onClose();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        bellRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [bellRef, onClose]);

  const unreadCount = notes.filter((n) => n.unread).length;

  return (
    <motion.div
      ref={panelRef}
      role="dialog"
      aria-label="Notifications"
      initial={{ opacity: 0, y: -8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.97 }}
      transition={{ duration: 0.22, ease: EASE_OUT }}
      className="fixed left-3 right-3 top-[74px] z-50 rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-3 text-[var(--foreground)] shadow-[var(--fy-pop)] sm:absolute sm:left-auto sm:right-0 sm:top-14 sm:w-[340px]"
    >
      <div className="flex items-center justify-between px-2 pb-2.5 pt-1">
        <p className="text-[15px] font-semibold tracking-[-0.015em]">
          Notifications{unreadCount > 0 ? ` (${unreadCount})` : ''}
        </p>
        <button
          type="button"
          onClick={onReadAll}
          className="fy-focus inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-[var(--fy-text)] transition-colors hover:bg-[var(--fy-soft)]"
        >
          <CheckCheck className="h-3.5 w-3.5" />
          Mark all read
        </button>
      </div>

      <ul className="grid gap-1">
        {notes.map((n) => {
          const person = PEOPLE.find((p) => p.id === n.who) ?? PEOPLE[0];
          return (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => onOpen(n)}
                className={`fy-focus flex w-full items-start gap-3 rounded-[14px] p-2.5 text-left transition-colors hover:bg-[var(--muted)] ${
                  n.unread ? 'bg-[var(--fy-soft)]' : ''
                }`}
              >
                <Avatar name={person.name} tint={person.tint} size={36} />
                <span className="min-w-0 flex-1 text-[13px] leading-[1.35]">
                  <span className="font-semibold text-[var(--foreground)]">{person.name}</span>{' '}
                  <span className="text-[var(--muted-foreground)]">{n.verb}</span>{' '}
                  <span className="font-medium text-[var(--foreground)]">{n.what}</span>
                  {n.tail ? (
                    <span className="text-[var(--muted-foreground)]"> {n.tail}</span>
                  ) : null}
                  <span className="mt-1 block text-[11.5px] text-[var(--fy-faint)]">
                    {n.ago} ago
                  </span>
                </span>
                {n.unread ? (
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 flex-none rounded-full bg-[var(--fy-700)]"
                  />
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}
