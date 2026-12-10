import React, { useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  Activity,
  Bot,
  BrainCircuit,
  Cpu,
  History,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Network,
  PanelLeftClose,
  Settings,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { ViewId } from '../data/workspaceData';

interface NavItem {
  id: ViewId;
  label: string;
  icon: LucideIcon;
}

const MAIN_MENU_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'governance', label: 'Governance', icon: ShieldCheck },
  { id: 'intelligence', label: 'Intelligence', icon: BrainCircuit },
  { id: 'inference', label: 'Inference', icon: Cpu },
  { id: 'observability', label: 'Observability', icon: Activity },
];

const OPERATIONS_ITEMS: NavItem[] = [
  { id: 'ai-workforce', label: 'AI Workforce', icon: Users },
  { id: 'agents', label: 'Agents', icon: Bot },
  { id: 'usage-history', label: 'Usage History', icon: History },
];

const SYSTEM_ITEMS: NavItem[] = [
  { id: 'support', label: 'Support', icon: LifeBuoy },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const NAV_GROUPS: { id: string; label: string; items: NavItem[] }[] = [
  { id: 'fy-nav-main', label: 'Main Menu', items: MAIN_MENU_ITEMS },
  { id: 'fy-nav-operations', label: 'Operations', items: OPERATIONS_ITEMS },
  { id: 'fy-nav-system', label: 'System', items: SYSTEM_ITEMS },
];

export function Sidebar({
  view,
  onGo,
  workspaceName,
  onLogout,
  onClose,
}: {
  view: ViewId;
  onGo: (v: ViewId) => void;
  workspaceName: string;
  pendingCount?: number;
  coveragePct?: number;
  onLogout?: () => void;
  onClose?: () => void;
}) {
  const reduced = useReducedMotion();
  const railRef = useRef<HTMLSpanElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastYRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const activeTarget = buttonRefs.current[view];
    const rail = railRef.current;
    if (!activeTarget || !rail) {
      if (rail) rail.style.opacity = '0';
      return;
    }
    const targetTop = activeTarget.offsetTop + (activeTarget.offsetHeight - 36) / 2;
    rail.style.opacity = '1';
    if (lastYRef.current === null || reduced) {
      rail.style.transform = `translateY(${targetTop}px)`;
    } else {
      rail.animate(
        [
          { transform: `translateY(${lastYRef.current}px)` },
          { transform: `translateY(${targetTop}px)` },
        ],
        { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
      );
      rail.style.transform = `translateY(${targetTop}px)`;
    }
    lastYRef.current = targetTop;
  }, [view, reduced]);

  return (
    <aside
      aria-label="Primary"
      className="fy-scroll flex h-full w-[228px] flex-none flex-col overflow-y-auto overscroll-contain rounded-[26px] bg-muted pb-[18px] pt-[22px] lg:mr-[14px] xl:w-[254px]"
    >
      <div className="flex items-center justify-between gap-2 pl-[24px] pr-[16px]">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src="/assets/aistudio/Ritvam_4cbae361.png"
            alt={workspaceName}
            className="h-9 w-9 flex-none rounded-[9px] object-contain"
          />
          <span className="truncate text-[21px] font-semibold tracking-[-0.03em]">
            {workspaceName}
          </span>
        </div>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            title="Close sidebar"
            className="fy-focus grid h-8 w-8 flex-none place-items-center rounded-[10px] text-muted-foreground transition-colors hover:bg-[var(--card)] hover:text-foreground"
          >
            <PanelLeftClose className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </button>
        ) : null}
      </div>

      <div className="relative mt-7 flex-1">
        <span
          ref={railRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-[1] h-9 w-[5px] rounded-r-md bg-[var(--fy-700)] opacity-0"
        />

        {NAV_GROUPS.map((group, groupIdx) => (
          <nav
            key={group.id}
            aria-labelledby={group.id}
            className={groupIdx > 0 ? 'mt-5' : undefined}
          >
            <p
              id={group.id}
              className="px-7 pb-2 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--fy-faint)]"
            >
              {group.label}
            </p>
            <ul>
              {group.items.map((item) => {
                const active = item.id === view;
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      ref={(el) => {
                        buttonRefs.current[item.id] = el;
                      }}
                      type="button"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => onGo(item.id)}
                      className={`group fy-focus-in relative flex w-full items-center gap-3 px-7 py-2 text-left text-[15px] whitespace-nowrap transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        active
                          ? 'font-semibold text-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon
                        className={`fy-nav-icon h-[20px] w-[20px] flex-none ${
                          active ? 'text-[var(--fy-mark)]' : ''
                        }`}
                        strokeWidth={1.75}
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-[18px] mt-5 border-t border-[var(--border)] pt-4">
        <button
          type="button"
          onClick={onLogout}
          className="fy-focus flex w-full items-center gap-3 rounded-[14px] px-3.5 py-2.5 text-left text-[15px] font-medium text-muted-foreground transition-colors hover:bg-[var(--fy-rose-bg)] hover:text-[var(--fy-rose)]"
        >
          <LogOut className="h-[20px] w-[20px] flex-none" strokeWidth={1.75} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

const MOBILE_TABS: { id: ViewId; label: string; icon: LucideIcon }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'governance', label: 'Governance', icon: ShieldCheck },
  { id: 'intelligence', label: 'Intelligence', icon: Network },
  { id: 'ai-workforce', label: 'Workforce', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function MobileNav({
  view,
  onGo,
}: {
  view: ViewId;
  onGo: (v: ViewId) => void;
}) {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed inset-x-2.5 bottom-2.5 z-40 flex items-center justify-around rounded-[20px] bg-card/95 px-2 py-1.5 shadow-[var(--fy-pop)] backdrop-blur-md lg:hidden"
    >
      {MOBILE_TABS.map((tab) => {
        const active =
          tab.id === view ||
          (tab.id === 'ai-workforce' && (view === 'agents' || view === 'usage-history'));
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() => onGo(tab.id)}
            className={`fy-focus flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-[14px] py-1.5 text-[11px] font-medium transition-colors ${
              active ? 'text-[var(--fy-mark)]' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.1 : 1.75} />
            <span className="truncate">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
