import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  ArrowUpRight as TrendIcon,
  Check,
  Pause,
  Play,
  Plus,
  ShieldAlert,
  Square,
  UserPlus,
} from 'lucide-react';
import {
  ANALYTICS_DAYS,
  type ConnectorItem,
  type TeamMember,
  type TeamState,
  type ViewId,
} from '../data/workspaceData';
import {
  Avatar,
  CARD_VARIANTS,
  Card,
  CardTitle,
  Chip,
  CountUp,
  Digit,
  EASE_OUT,
  HighlightText,
  LIST_ITEM_VARIANTS,
  ViewHead,
  useCountUp,
} from './Primitives';

function formatClock(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}

function StatCard({
  title,
  value,
  note,
  trend,
  hero,
  area,
  onOpen,
}: {
  title: string;
  value: number;
  note: string;
  trend?: string;
  hero?: boolean;
  area: string;
  onOpen: () => void;
}) {
  return (
    <Card
      as="article"
      area={area}
      lift
      className={`flex min-h-[150px] flex-col xl:min-h-[164px] ${hero ? 'fy-hero !border-transparent' : ''}`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <h2 className="text-[14.5px] font-medium tracking-[-0.015em] sm:text-[16.5px]">{title}</h2>
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open ${title}`}
          className={`fy-focus grid h-[30px] w-[30px] flex-none place-items-center rounded-full transition-[transform,background-color,color] duration-300 [transition-timing-function:cubic-bezier(.22,1,.36,1)] hover:rotate-45 sm:h-[38px] sm:w-[38px] ${
            hero
              ? 'bg-[#f1f8f3] text-[var(--fy-950)] hover:bg-[var(--fy-400)]'
              : 'shadow-[inset_0_0_0_1.5px_currentColor] hover:bg-foreground hover:text-card'
          }`}
        >
          <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>

      <p className="mb-2 mt-auto pt-3 text-[30px] font-semibold leading-none tracking-[-0.03em] sm:text-[36px]">
        <CountUp value={value} />
      </p>

      <p
        className={`flex items-center gap-2 text-[11.5px] sm:text-[13px] ${
          hero
            ? 'text-[#b9e6cb]'
            : trend === undefined
              ? 'text-[var(--fy-text)]'
              : 'text-muted-foreground'
        }`}
      >
        {trend !== undefined ? (
          <span className="inline-flex items-center gap-px rounded-[5px] px-1 text-[10.5px] leading-4 shadow-[inset_0_0_0_1px_currentColor]">
            {trend}
            <TrendIcon className="h-2.5 w-2.5" strokeWidth={2.6} />
          </span>
        ) : null}
        <span>{note}</span>
      </p>
    </Card>
  );
}

function BarsCard() {
  const containerRef = useRef<HTMLElement | null>(null);
  const barRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tipRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState(3);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const headingId = useId();

  useLayoutEffect(() => {
    const place = () => {
      const container = containerRef.current;
      const bar = barRefs.current[selected];
      const tip = tipRef.current;
      if (!container || !bar || !tip) return;
      const cRect = container.getBoundingClientRect();
      const bRect = bar.getBoundingClientRect();
      setPos({
        x: bRect.left + bRect.width / 2 - cRect.left - tip.offsetWidth / 2,
        y: bRect.top - cRect.top - tip.offsetHeight - 12,
      });
    };
    place();
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(place);
    ro.observe(container);
    return () => ro.disconnect();
  }, [selected, ready]);

  useLayoutEffect(() => {
    const t = window.setTimeout(() => setReady(true), 800);
    return () => window.clearTimeout(t);
  }, []);

  const current = ANALYTICS_DAYS[selected];

  return (
    <motion.section
      ref={containerRef}
      variants={CARD_VARIANTS}
      style={{ gridArea: 'an' }}
      aria-labelledby={headingId}
      className="relative flex min-w-0 flex-col rounded-[20px] border border-[var(--border)] bg-card p-[18px] sm:p-5"
    >
      <CardTitle id={headingId}>Governance Analytics</CardTitle>
      <p className="sr-only">
        Daily policy enforcement rate this week. Hatched bars represent projected days.
      </p>

      <ol className="mt-5 grid min-h-[170px] flex-1 grid-cols-7 gap-2 sm:gap-3 xl:min-h-[150px]">
        {ANALYTICS_DAYS.map((day, idx) => (
          <li key={day.full} className="grid min-w-0 grid-rows-[1fr_auto] gap-2.5">
            <button
              ref={(el) => {
                barRefs.current[idx] = el;
              }}
              type="button"
              aria-label={`${day.full}, ${day.kind === 'plan' ? 'planned' : 'enforced'} ${day.v}%`}
              aria-pressed={selected === idx}
              onPointerEnter={() => setSelected(idx)}
              onFocus={() => setSelected(idx)}
              onClick={() => setSelected(idx)}
              style={{ height: `${day.v}%` }}
              className="fy-focus relative min-h-10 w-full self-end overflow-hidden rounded-full [-webkit-tap-highlight-color:transparent]"
            >
              <motion.span
                initial={{ y: '101%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.4 + idx * 0.06 }}
                className={`absolute inset-0 rounded-[inherit] transition-[filter] hover:brightness-110 ${
                  day.kind === 'plan'
                    ? 'fy-hatch'
                    : day.kind === 'mid'
                      ? 'bg-[var(--fy-700)]'
                      : day.kind === 'light'
                        ? 'bg-[var(--fy-400)]'
                        : 'bg-[var(--fy-strong)]'
                }`}
              />
            </button>
            <span
              aria-hidden="true"
              className={`text-center text-sm ${
                selected === idx ? 'font-semibold text-foreground' : 'text-[var(--fy-faint)]'
              }`}
            >
              {day.d}
            </span>
          </li>
        ))}
      </ol>

      <motion.div
        ref={tipRef}
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          x: pos.x,
          y: pos.y,
          opacity: ready ? 1 : 0,
          scale: ready ? 1 : 0.8,
        }}
        transition={{
          x: { duration: 0.35, ease: EASE_OUT },
          y: { duration: 0.35, ease: EASE_OUT },
          opacity: { duration: 0.25 },
          scale: { type: 'spring', bounce: 0, duration: 0.35 },
        }}
        className="fy-stem pointer-events-none absolute left-0 top-0 z-[2] whitespace-nowrap rounded-[7px] bg-card px-2 py-[3px] text-[11px] font-semibold shadow-[0_0_0_1px_var(--border),0_6px_16px_-8px_rgb(19_26_21/0.35)]"
      >
        {current.kind === 'plan' ? 'Plan ' : ''}
        {current.v}%
      </motion.div>
    </motion.section>
  );
}

function ProgressRing({
  verified,
  enforced,
  pending,
}: {
  verified: number;
  enforced: number;
  pending: number;
}) {
  const patternId = `fy-hatch-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const total = Math.max(1, verified + enforced + pending);
  const share = (val: number) => (val / total) * 100;
  const displayPct = useCountUp(Math.round(share(verified + enforced)), {
    duration: 1.2,
    delay: 0.4,
  });

  let offset = 0;
  const segments = [
    { k: 'verified', len: share(verified), off: 0 },
    { k: 'enforced', len: share(enforced), off: -(offset += share(verified)) },
    { k: 'pending', len: share(pending), off: -(offset += share(enforced)) },
  ];

  const strokes: Record<string, string> = {
    verified: 'var(--fy-700)',
    enforced: 'var(--fy-strong)',
    pending: `url(#${patternId})`,
  };

  const arcPath = 'M32 120a98 98 0 0 1 196 0';

  return (
    <div className="relative mx-auto mt-3 grid w-full max-w-[290px] flex-1 place-items-end">
      <svg viewBox="0 0 260 142" className="h-auto w-full overflow-visible" aria-hidden="true">
        <defs>
          <pattern id={patternId} patternUnits="userSpaceOnUse" width="8" height="8">
            <rect width="8" height="8" style={{ fill: 'var(--card)' }} />
            <path
              d="M-2 2l4-4M0 8l8-8M6 10l4-4"
              style={{ stroke: 'var(--fy-hatch)', strokeWidth: 2 }}
            />
          </pattern>
        </defs>
        <path
          d={arcPath}
          pathLength={100}
          fill="none"
          strokeWidth={44}
          strokeLinecap="round"
          style={{ stroke: 'var(--muted)' }}
        />
        {[...segments].reverse().map((seg, i) => (
          <motion.path
            key={seg.k}
            d={arcPath}
            pathLength={100}
            fill="none"
            strokeWidth={44}
            strokeLinecap="round"
            style={{ stroke: strokes[seg.k] }}
            initial={{ strokeDasharray: '0 100', strokeDashoffset: 0, opacity: 0 }}
            animate={{
              strokeDasharray: `${seg.len} 100`,
              strokeDashoffset: seg.off,
              opacity: seg.len < 0.5 ? 0 : 1,
            }}
            transition={{ duration: 1, ease: EASE_OUT, delay: 0.35 + i * 0.1 }}
          />
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-1.5 text-center">
        <p className="text-[38px] font-semibold leading-none tracking-[-0.04em]">
          {Math.round(displayPct)}%
        </p>
        <p className="mt-1 text-xs text-muted-foreground">Policies Enforced</p>
      </div>
    </div>
  );
}

const STATE_BADGE: Record<TeamState, string> = {
  done: 'text-[var(--fy-text)] bg-[var(--fy-soft)]',
  prog: 'text-[var(--fy-amber)] bg-[var(--fy-amber-bg)]',
  pend: 'text-[var(--fy-rose)] bg-[var(--fy-rose-bg)]',
};

const STATE_LABEL: Record<TeamState, string> = {
  done: 'Verified',
  prog: 'Active',
  pend: 'Pending',
};

export function DashboardView({
  q,
  policyCount,
  blockedCount,
  connectors,
  team,
  pendingEscalations,
  escalationApproved,
  elapsed,
  running,
  onApproveEscalation,
  onTracker,
  onOpenDialog,
  onExportAudit,
  onGo,
}: {
  q: string;
  policyCount: number;
  blockedCount: number;
  connectors: ConnectorItem[];
  team: TeamMember[];
  pendingEscalations: number;
  escalationApproved: boolean;
  elapsed: number;
  running: boolean;
  onApproveEscalation: () => void;
  onTracker: (action: 'toggle' | 'stop') => void;
  onOpenDialog: (kind: 'policy' | 'connector' | 'member') => void;
  onExportAudit: () => void;
  onGo: (view: ViewId) => void;
}) {
  const filteredConnectors = q
    ? connectors.filter((c) => `${c.name} ${c.detail}`.toLowerCase().includes(q))
    : connectors;
  const filteredTeam = q
    ? team.filter((m) => `${m.name} ${m.task}`.toLowerCase().includes(q))
    : team;

  const clockDigits = formatClock(elapsed)
    .replace(/:/g, '')
    .split('')
    .map((d) => Number(d));

  return (
    <>
      <ViewHead
        id="fy-h-dashboard"
        title="Dashboard"
        sub="Control, audit, and observe AI governance, context memory, and workforce operations."
        actions={
          <>
            <button
              type="button"
              onClick={() => onOpenDialog('policy')}
              className="fy-primary fy-focus inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-[22px] text-[15px] font-medium"
            >
              <Plus className="h-[18px] w-[18px]" strokeWidth={2.2} />
              Add Policy
            </button>
            <button
              type="button"
              onClick={onExportAudit}
              className="fy-ghost fy-focus inline-flex h-[46px] items-center justify-center whitespace-nowrap rounded-full px-[22px] text-[15px] font-medium transition-colors"
            >
              Export Audit
            </button>
          </>
        }
      />

      <div className="fy-grid">
        <StatCard
          area="s1"
          hero
          title="Governed Policies"
          value={policyCount}
          trend="6+"
          note="Ritvam Chokepoint"
          onOpen={() => onGo('governance')}
        />
        <StatCard
          area="s2"
          title="Blocked Inputs"
          value={blockedCount}
          trend="4+"
          note="Injection & policy blocks"
          onOpen={() => onGo('governance')}
        />
        <StatCard
          area="s3"
          title="Context Sources"
          value={connectors.length}
          trend="2+"
          note="Routed through Sutra"
          onOpen={() => onGo('intelligence')}
        />
        <StatCard
          area="s4"
          title="Pending Approvals"
          value={pendingEscalations}
          note={pendingEscalations > 0 ? 'Awaiting human sign-off' : 'Queue cleared'}
          onOpen={() => onGo('governance')}
        />

        <BarsCard />

        {/* Pending Escalations (Reminders slot) */}
        <Card area="re" label="Pending escalations" className="flex flex-col">
          <div className="flex items-center justify-between gap-3">
            <CardTitle>Escalations</CardTitle>
            <Chip icon={ShieldAlert} onClick={() => onGo('governance')}>
              Ritvam
            </Chip>
          </div>

          <div className="mt-4">
            <p className="text-[20px] font-semibold leading-[1.2] tracking-[-0.02em]">
              {escalationApproved
                ? 'All Escalations Signed Off'
                : 'Bulk CRM Export · SmartRFP'}
            </p>
            <p className="mt-1.5 text-[13.5px] text-[var(--fy-faint)]">
              {escalationApproved
                ? 'Audit row persisted to immutable governance log'
                : 'Queued : 02:00 pm - 02:30 pm'}
            </p>
          </div>

          <button
            type="button"
            onClick={escalationApproved ? () => onGo('governance') : onApproveEscalation}
            className="fy-primary fy-focus mt-auto flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-[14.5px] font-medium transition-colors"
          >
            <Check className="h-4 w-4" strokeWidth={2.3} />
            {escalationApproved ? 'View Governance Rules' : 'Approve Escalation'}
          </button>
        </Card>

        {/* Right Side Column: Sutra Connectors + Audit Session Timer */}
        <div className="fy-side">
          <Card area="pr" label="Sutra connectors" className="fy-grow flex flex-col">
            <div className="flex items-center justify-between gap-3">
              <CardTitle>Sutra Connectors</CardTitle>
              <Chip icon={Plus} onClick={() => onOpenDialog('connector')}>
                Connect
              </Chip>
            </div>

            <ul className="mt-4 grid gap-1.5">
              {filteredConnectors.map((conn, i) => (
                <motion.li
                  key={conn.id}
                  custom={i}
                  variants={LIST_ITEM_VARIANTS}
                >
                  <button
                    type="button"
                    onClick={() => onGo('intelligence')}
                    className="group fy-focus flex w-full items-center gap-3 rounded-[12px] px-2 py-1.5 text-left transition-[background-color,transform] duration-150 hover:translate-x-0.5 hover:bg-muted/80"
                  >
                    <span
                      aria-hidden="true"
                      className={`fy-pico fy-pico-${conn.pico} transition-transform duration-150 group-hover:scale-105`}
                    />
                    <span className="grid min-w-0 flex-1">
                      <span className="truncate text-[14.5px] font-medium">
                        <HighlightText text={conn.name} q={q} />
                      </span>
                      <span className="truncate text-[12px] text-[var(--fy-faint)]">
                        <HighlightText text={conn.detail} q={q} />
                      </span>
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
            {filteredConnectors.length === 0 ? (
              <p className="mt-3 text-[13.5px] text-[var(--fy-faint)]">
                No connectors match your search.
              </p>
            ) : null}
          </Card>

          <motion.section
            variants={CARD_VARIANTS}
            style={{ gridArea: 'tr' }}
            aria-label="Audit session timer"
            className="fy-swirl flex min-h-[200px] flex-col rounded-[20px] p-[18px] sm:p-5"
          >
            <h2 className="text-[18px] font-medium tracking-[-0.02em]">Audit Session</h2>
            <p
              role="timer"
              aria-label={`Session duration ${formatClock(elapsed)}`}
              className="mt-auto flex justify-center pt-3 text-center text-[40px] font-semibold tracking-[-0.02em] xl:text-[42px]"
            >
              <span aria-hidden="true" className="flex">
                {clockDigits.map((d, idx) => (
                  <span key={idx} className="flex">
                    {idx === 2 || idx === 4 ? <span className="px-[0.02em]">:</span> : null}
                    <Digit d={d} />
                  </span>
                ))}
              </span>
            </p>
            <div className="mt-3 flex justify-center gap-3.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onTracker('toggle')}
                aria-label={running ? 'Pause audit timer' : 'Start audit timer'}
                className="grid h-[50px] w-[50px] place-items-center rounded-full bg-[#f1f8f3] text-[var(--fy-950)] outline-none focus-visible:shadow-[0_0_0_3px_var(--fy-deep),0_0_0_5px_#f1f8f3]"
              >
                {running ? (
                  <Pause className="h-5 w-5" fill="currentColor" strokeWidth={0} />
                ) : (
                  <Play className="h-5 w-5 translate-x-px" fill="currentColor" strokeWidth={0} />
                )}
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onTracker('stop')}
                aria-label="Stop and record audit session"
                className="grid h-[50px] w-[50px] place-items-center rounded-full bg-[#d63a3a] text-[#f1f8f3] outline-none focus-visible:shadow-[0_0_0_3px_var(--fy-deep),0_0_0_5px_#f1f8f3]"
              >
                <Square className="h-[18px] w-[18px]" fill="currentColor" strokeWidth={0} />
              </motion.button>
            </div>
          </motion.section>
        </div>

        {/* Team Collaboration */}
        <Card area="tm" label="Governance and operations team">
          <div className="flex items-center justify-between gap-3">
            <CardTitle>Workforce Owners</CardTitle>
            <Chip icon={UserPlus} onClick={() => onOpenDialog('member')}>
              Add Reviewer
            </Chip>
          </div>

          <ul className="mt-4 grid gap-1.5">
            {filteredTeam.map((member, i) => (
              <motion.li
                key={member.id}
                custom={i + 2}
                variants={LIST_ITEM_VARIANTS}
                className="group flex items-center gap-3.5 rounded-[12px] px-2 py-1.5 transition-[background-color,transform] duration-150 hover:translate-x-0.5 hover:bg-muted/70"
              >
                <span className="transition-transform duration-150 group-hover:scale-105">
                  <Avatar name={member.name} tint={member.tint} size={42} />
                </span>
                <span className="grid min-w-0 flex-1">
                  <span className="text-[15px] font-medium">
                    <HighlightText text={member.name} q={q} />
                  </span>
                  <span className="truncate text-[12.5px] text-[var(--fy-faint)]">
                    Owns <b className="font-semibold text-foreground">{member.task}</b>
                  </span>
                </span>
                <span
                  className={`flex-none rounded-md px-2 py-0.5 text-[11px] font-medium shadow-[inset_0_0_0_1px_currentColor] ${STATE_BADGE[member.state]}`}
                >
                  {STATE_LABEL[member.state]}
                </span>
              </motion.li>
            ))}
          </ul>
          {filteredTeam.length === 0 ? (
            <p className="mt-3 text-[13.5px] text-[var(--fy-faint)]">
              No reviewers match your search.
            </p>
          ) : null}
        </Card>

        {/* Compliance Coverage (Project Progress slot) */}
        <Card area="pg" label="Compliance coverage" className="flex flex-col">
          <CardTitle>Compliance Coverage</CardTitle>
          <ProgressRing verified={14} enforced={8} pending={pendingEscalations + 3} />
          <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[13px] text-muted-foreground">
            <li className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-4 w-4 rounded-full bg-[var(--fy-700)]" />
              Verified
            </li>
            <li className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-4 w-4 rounded-full bg-[var(--fy-strong)]" />
              Enforced
            </li>
            <li className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="fy-sw-hatch h-4 w-4 rounded-full" />
              Pending
            </li>
          </ul>
        </Card>
      </div>
    </>
  );
}
