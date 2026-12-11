import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Bell, ChevronDown, Moon, PanelLeftOpen, Search, Sun } from 'lucide-react';
import {
  ACCENT_SWATCHES,
  AI_WORKERS,
  INITIAL_CONNECTORS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TEAM,
  OPEN_SOURCE_AGENTS,
  TIMEZONES,
  type ConnectorItem,
  type NotificationItem,
  type TeamMember,
  type ViewId,
} from './data/workspaceData';
import {
  Avatar,
  ConfirmToast,
  EASE_OUT,
  ModalDialog,
  PAGE_VARIANTS,
  type ModalField,
} from './components/Primitives';
import { MobileNav, Sidebar } from './components/Sidebar';
import { NotificationsPopover } from './components/NotificationsPopover';
import { AccountPopover } from './components/AccountPopover';
import { DashboardView } from './components/DashboardView';
import { GovernanceView } from './components/GovernanceView';
import { InferenceView } from './components/InferenceView';
import { SutraView } from './components/SutraView';
import { AIWorkforceView } from './components/AIWorkforceView';
import { AgentsView } from './components/AgentsView';
import { BlankView } from './components/BlankView';
import { SupportView } from './components/SupportView';
import { SettingsView, type ProfileState } from './components/SettingsView';

type DialogKind = 'policy' | 'connector' | 'member' | 'access' | 'waitlist' | 'agent-connect' | null;

const AVATAR_TINTS = ['#f6c6c2', '#cdeccf', '#cfd6f7', '#f5dfb5', '#e5d3f5', '#c9ebf0'];

export default function App() {
  const [view, setView] = useState<ViewId>('dashboard');
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [accent, setAccent] = useState('#285c8f');
  const [weekStart, setWeekStart] = useState<0 | 1>(1);
  const [bellOpen, setBellOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [dialog, setDialog] = useState<DialogKind>(null);
  const [dialogTitleOverride, setDialogTitleOverride] = useState<string | null>(null);
  const [waitlistWorker, setWaitlistWorker] = useState<string>(AI_WORKERS[0].title);
  const [connectAgent, setConnectAgent] = useState<string>(OPEN_SOURCE_AGENTS[0].title);
  const [toast, setToast] = useState<string | null>(null);

  // Interactive workspace state
  const [policyCount, setPolicyCount] = useState(24);
  const [blockedCount, setBlockedCount] = useState(18);
  const [pendingEscalations, setPendingEscalations] = useState(3);
  const [escalationApproved, setEscalationApproved] = useState(false);
  const [connectors, setConnectors] = useState<ConnectorItem[]>(INITIAL_CONNECTORS);
  const [team, setTeam] = useState<TeamMember[]>(INITIAL_TEAM);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [profile, setProfile] = useState<ProfileState>({
    name: 'Akash Negi',
    email: 'user@technology-hq.com',
    role: 'Member',
    tz: TIMEZONES[0],
    bio: 'Leading Ritvam enforcement policies and Sutra context topology across Ritvam.ai.',
  });

  // Audit session timer
  const [elapsedBase, setElapsedBase] = useState(5048); // 01:24:08
  const [runningSince, setRunningSince] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState(Date.now());

  const searchRef = useRef<HTMLInputElement>(null);
  const bellRef = useRef<HTMLButtonElement>(null);
  const accountRef = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    if (runningSince === null) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [runningSince]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3000);
  };

  const navigate = (next: ViewId) => {
    setView(next);
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const elapsed =
    runningSince !== null ? elapsedBase + Math.floor((nowMs - runningSince) / 1000) : elapsedBase;

  const handleTracker = (action: 'toggle' | 'stop') => {
    if (action === 'toggle') {
      if (runningSince !== null) {
        setElapsedBase((b) => b + Math.floor((Date.now() - runningSince) / 1000));
        setRunningSince(null);
        showToast('Audit session paused');
      } else {
        setNowMs(Date.now());
        setRunningSince(Date.now());
        showToast('Audit session running');
      }
    } else {
      const total = elapsed;
      setRunningSince(null);
      setElapsedBase(0);
      const mins = Math.max(1, Math.round(total / 60));
      showToast(`Logged ${mins} min audit session to immutable trail`);
    }
  };

  const handleApproveEscalation = () => {
    setEscalationApproved(true);
    setPendingEscalations((c) => Math.max(0, c - 1));
    showToast('Bulk CRM export escalation approved and logged');
  };

  const handleExportAudit = () => {
    setBlockedCount((b) => b);
    showToast('Compliance audit bundle exported (JSON / SOC 2 evidence)');
  };

  const unreadExists = notifications.some((n) => n.unread);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const normalizedQuery = query.trim().toLowerCase();

  const dialogConfig: Record<
    Exclude<DialogKind, null>,
    { title: string; submit: string; fields: ModalField[] }
  > = {
    policy: {
      title: 'Add Ritvam policy',
      submit: 'Enforce policy',
      fields: [
        {
          name: 'name',
          label: 'Policy name',
          type: 'text',
          value: '',
          placeholder: 'e.g. Block cross-tenant CRM export',
        },
        {
          name: 'category',
          label: 'Control plane',
          type: 'select',
          value: 'Prompt Policies',
          options: [
            'Model Access Control',
            'Prompt Policies',
            'Data Access Policies',
            'Agent Execution Rights',
            'Approval Workflows',
          ],
        },
        {
          name: 'mode',
          label: 'Failure behavior',
          type: 'select',
          value: 'Fail-closed (Critical)',
          options: ['Fail-closed (Critical)', 'Fail-open (Advisory)'],
        },
      ],
    },
    connector: {
      title: dialogTitleOverride || 'Connect source to Sutra',
      submit: 'Save connector',
      fields: [
        {
          name: 'name',
          label: 'Connector name',
          type: 'text',
          value: dialogTitleOverride ? dialogTitleOverride.replace('Configure ', '') : '',
          placeholder: 'e.g. HubSpot CRM',
        },
        {
          name: 'detail',
          label: 'Ingestion mode',
          type: 'select',
          value: 'Federated live query via MCP',
          options: [
            'Federated live query via MCP',
            'Indexed Knowledge Plane',
            'Webhook event stream',
            'SSO directory sync',
          ],
        },
      ],
    },
    member: {
      title: 'Add governance reviewer',
      submit: 'Add reviewer',
      fields: [
        { name: 'name', label: 'Full name', type: 'text', value: '', placeholder: 'e.g. Maya Patel' },
        {
          name: 'task',
          label: 'Policy responsibility',
          type: 'text',
          value: 'Human Escalation Queue',
        },
      ],
    },
    access: {
      title: 'Request Priority Connector Access',
      submit: 'Send request',
      fields: [
        {
          name: 'connector',
          label: 'Requested connector',
          type: 'select',
          value: 'CRM Connectors (Salesforce / HubSpot / Zoho)',
          options: [
            'CRM Connectors (Salesforce / HubSpot / Zoho)',
            'Workflow Automation (Zapier / Make / n8n)',
            'Notification Channels (Slack / Teams)',
            'SSO & Directory Sync (Okta / Azure AD)',
            'Data Sources (SharePoint / Confluence / Notion)',
            'Custom MCP Adapter',
          ],
        },
        {
          name: 'email',
          label: 'Work email',
          type: 'text',
          value: profile.email,
        },
        {
          name: 'notes',
          label: 'Deployment & isolation notes',
          type: 'textarea',
          value: '',
          placeholder: 'SaaS, Private VPC, or air-gapped on-premises requirements...',
        },
      ],
    },
    waitlist: {
      title: 'Join AI Workforce Waiting List',
      submit: 'Join waiting list',
      fields: [
        {
          name: 'worker',
          label: 'AI worker role',
          type: 'select',
          value: waitlistWorker,
          options: AI_WORKERS.map((w) => w.title),
        },
        {
          name: 'email',
          label: 'Work email',
          type: 'text',
          value: profile.email,
        },
        {
          name: 'workflows',
          label: 'Target workflows & systems',
          type: 'textarea',
          value: '',
          placeholder: 'Describe CRM, ticketing, ERP, or approval workflows to scope...',
        },
      ],
    },
    'agent-connect': {
      title: 'Request Agent Access',
      submit: 'Request access',
      fields: [
        {
          name: 'agent',
          label: 'Open-source agent',
          type: 'select',
          value: connectAgent,
          options: OPEN_SOURCE_AGENTS.map((a) => a.title),
        },
        {
          name: 'email',
          label: 'Work email',
          type: 'text',
          value: profile.email,
        },
        {
          name: 'notes',
          label: 'Tenant & deployment details',
          type: 'textarea',
          value: '',
          placeholder: 'Share tenant ID, VPC/on-prem setup, or Sutra data sources to connect...',
        },
      ],
    },
  };

  const handleDialogSubmit = (kind: Exclude<DialogKind, null>, vals: Record<string, string>) => {
    setDialog(null);
    setDialogTitleOverride(null);
    if (kind === 'policy') {
      setPolicyCount((c) => c + 1);
      showToast(`Policy “${vals.name.trim()}” enforced at Ritvam chokepoint`);
    } else if (kind === 'connector') {
      const name = vals.name.trim() || 'Custom Connector';
      setConnectors((prev) => [
        { id: `c${Date.now()}`, name, detail: vals.detail, pico: 'new' },
        ...prev,
      ]);
      showToast(`“${name}” routed through Sutra context layer`);
    } else if (kind === 'member') {
      const name = vals.name.trim();
      setTeam((prev) => [
        ...prev,
        {
          id: `m${Date.now()}`,
          name,
          tint: AVATAR_TINTS[prev.length % AVATAR_TINTS.length],
          task: vals.task.trim() || 'Policy Review',
          state: 'pend',
        },
      ]);
      showToast(`${name} added to governance reviewers`);
    } else if (kind === 'access') {
      showToast(`Priority access request sent to support@ritvam.ai`);
    } else if (kind === 'waitlist') {
      showToast(`Added to AI Workforce waiting list for ${vals.worker}`);
    } else if (kind === 'agent-connect') {
      showToast(`Tenant connection request sent for ${vals.agent}`);
    }
  };

  const searchPlaceholder =
    view === 'governance'
      ? 'Search Ritvam principles and controls'
      : view === 'intelligence' || view === 'sutra'
        ? 'Search Sutra planes and integrations'
        : view === 'inference'
          ? 'Search MIRA models, tiers, and capabilities'
          : view === 'ai-workforce'
            ? 'Search AI workers, principles, and use cases'
            : view === 'agents'
              ? 'Search open-source agents'
              : view === 'support'
                ? 'Search past support tickets'
                : 'Search connectors, policies, and owners';

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`fy-root ${theme === 'dark' ? 'fy-dark' : ''} min-h-[100dvh] w-full`}
        style={{ '--fy-a': accent } as React.CSSProperties}
      >
        <div className="mx-auto flex min-h-[100dvh] w-full max-w-[100rem] gap-[14px] p-2.5 sm:p-[14px] lg:h-[100dvh] lg:min-h-0 lg:gap-0 lg:overflow-hidden">
          <AnimatePresence initial={false}>
            {sidebarOpen ? (
              <motion.div
                key="desktop-sidebar"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.26, ease: EASE_OUT }}
                className="hidden h-full flex-none overflow-hidden lg:block"
              >
                <Sidebar
                  view={view}
                  onGo={navigate}
                  workspaceName="Ritvam.ai"
                  onLogout={() => showToast(`Signed out of ${profile.email}`)}
                  onClose={() => setSidebarOpen(false)}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="flex min-w-0 flex-1 flex-col gap-2.5 sm:gap-[14px] lg:min-h-0">
            {/* Top Bar */}
            <motion.header
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.06 }}
              className="relative z-30 flex items-center gap-2 rounded-[22px] bg-muted p-2.5 sm:gap-3 sm:rounded-[26px] sm:px-4 sm:py-3"
            >
              {!sidebarOpen ? (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Open sidebar"
                  title="Open sidebar"
                  className="fy-focus hidden h-11 w-11 flex-none place-items-center rounded-full bg-[var(--card)] text-[var(--foreground)] transition-colors hover:bg-[var(--fy-soft)] hover:text-[var(--fy-mark)] lg:grid sm:h-12 sm:w-12"
                >
                  <PanelLeftOpen className="h-5 w-5" strokeWidth={1.8} />
                </button>
              ) : null}
              <span
                className={`grid h-11 w-11 flex-none place-items-center ${sidebarOpen ? 'lg:hidden' : ''}`}
                title="Ritvam.ai"
              >
                <img
                  src="/assets/aistudio/Ritvam_4cbae361.png"
                  alt="Ritvam.ai"
                  className="h-9 w-9 rounded-[9px] object-contain"
                />
                <span className="sr-only">Ritvam.ai</span>
              </span>

              <form
                role="search"
                className="relative min-w-0 flex-1 sm:max-w-[400px]"
                onSubmit={(e) => e.preventDefault()}
              >
                <label htmlFor="fy-search" className="sr-only">
                  Search workspace
                </label>
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground"
                  aria-hidden="true"
                />
                <input
                  ref={searchRef}
                  id="fy-search"
                  type="search"
                  autoComplete="off"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setQuery('');
                  }}
                  placeholder={searchPlaceholder}
                  className="h-11 w-full rounded-full border border-[#d8ddd9] bg-card pl-11 pr-4 text-[14.5px] text-foreground outline-none placeholder:text-[var(--fy-faint)] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_var(--fy-soft)] dark:border-[#2a362e] sm:h-12 sm:pl-12 [&::-webkit-search-cancel-button]:hidden"
                />
              </form>

              <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                  aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                  className="fy-focus relative grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-card sm:h-12 sm:w-12"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-5 w-5" strokeWidth={1.8} />
                  ) : (
                    <Moon className="h-5 w-5" strokeWidth={1.8} />
                  )}
                </motion.button>

                <div className="sm:relative">
                  <motion.button
                    ref={bellRef}
                    type="button"
                    whileHover={{ y: -2 }}
                    onClick={() => {
                      setAccountOpen(false);
                      setBellOpen((o) => !o);
                    }}
                    aria-expanded={bellOpen}
                    aria-label={
                      unreadExists ? `Notifications, ${unreadCount} unread` : 'Notifications'
                    }
                    className="fy-focus relative grid h-11 w-11 place-items-center rounded-full bg-card sm:h-12 sm:w-12"
                  >
                    <Bell className="h-5 w-5" strokeWidth={1.8} />
                    {unreadExists ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-[11px] top-[10px] h-2 w-2 rounded-full bg-[var(--fy-rose)] shadow-[0_0_0_2px_var(--card)] sm:right-[13px] sm:top-3"
                      />
                    ) : null}
                  </motion.button>

                  <AnimatePresence>
                    {bellOpen ? (
                      <NotificationsPopover
                        notes={notifications}
                        bellRef={bellRef}
                        onClose={() => setBellOpen(false)}
                        onReadAll={() => {
                          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                          showToast('All notifications marked as read');
                        }}
                        onOpen={(item) => {
                          setNotifications((prev) =>
                            prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n)),
                          );
                          navigate(item.view);
                          setBellOpen(false);
                        }}
                      />
                    ) : null}
                  </AnimatePresence>
                </div>

                <div className="hidden sm:relative sm:block">
                  <button
                    ref={accountRef}
                    type="button"
                    aria-expanded={accountOpen}
                    aria-haspopup="menu"
                    onClick={() => {
                      setBellOpen(false);
                      setAccountOpen((o) => !o);
                    }}
                    aria-label={`Account menu for ${profile.name}`}
                    className="fy-focus flex items-center gap-3 rounded-full py-0.5 pl-0.5 pr-2 text-left transition-colors hover:bg-card/70"
                  >
                    <Avatar name={profile.name} tint="#000000" textColor="#ffffff" size={44} />
                    <span className="hidden xl:grid xl:justify-items-start">
                      <span className="max-w-[180px] truncate text-[15px] font-medium leading-tight">
                        {profile.name}
                      </span>
                      <span className="mt-0.5 inline-flex items-center rounded-full border border-black bg-transparent px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.04em] text-black dark:border-white dark:text-white">
                        {profile.role || 'Member'}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                        accountOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {accountOpen ? (
                      <AccountPopover
                        name={profile.name}
                        email={profile.email}
                        role={profile.role}
                        triggerRef={accountRef}
                        onClose={() => setAccountOpen(false)}
                        onAccount={() => {
                          setAccountOpen(false);
                          navigate('settings');
                        }}
                        onLogout={() => {
                          setAccountOpen(false);
                          showToast(`Signed out of ${profile.email}`);
                        }}
                      />
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </motion.header>

            {/* Scrollable Main Content Viewport */}
            <motion.main
              ref={(el) => {
                mainRef.current = el;
              }}
              aria-labelledby={`fy-h-${view}`}
              className="fy-scroll min-w-0 flex-1 rounded-[22px] bg-muted px-2.5 pb-28 pt-6 sm:rounded-[26px] sm:px-[22px] lg:min-h-0 lg:overflow-y-auto lg:pb-[22px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={view}
                  variants={PAGE_VARIANTS}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="lg:flex lg:min-h-full lg:flex-col"
                >
                  {view === 'dashboard' ? (
                    <DashboardView
                      q={normalizedQuery}
                      policyCount={policyCount}
                      blockedCount={blockedCount}
                      connectors={connectors}
                      team={team}
                      pendingEscalations={pendingEscalations}
                      escalationApproved={escalationApproved}
                      elapsed={elapsed}
                      running={runningSince !== null}
                      onApproveEscalation={handleApproveEscalation}
                      onTracker={handleTracker}
                      onOpenDialog={(kind) => {
                        setDialogTitleOverride(null);
                        setDialog(kind);
                      }}
                      onExportAudit={handleExportAudit}
                      onGo={navigate}
                    />
                  ) : view === 'governance' ? (
                    <GovernanceView
                      q={normalizedQuery}
                      onOpenPolicyDialog={() => {
                        setDialogTitleOverride(null);
                        setDialog('policy');
                      }}
                      onToast={showToast}
                      onGo={navigate}
                    />
                  ) : view === 'intelligence' || view === 'sutra' ? (
                    <SutraView
                      q={normalizedQuery}
                      headingId={`fy-h-${view}`}
                      onRequestAccess={() => {
                        setDialogTitleOverride(null);
                        setDialog('access');
                      }}
                      onConnectIntegration={(title) => {
                        setDialogTitleOverride(`Configure ${title}`);
                        setDialog('connector');
                      }}
                    />
                  ) : view === 'ai-workforce' ? (
                    <AIWorkforceView
                      q={normalizedQuery}
                      onJoinWaitlist={(workerTitle) => {
                        setDialogTitleOverride(null);
                        setWaitlistWorker(workerTitle || AI_WORKERS[0].title);
                        setDialog('waitlist');
                      }}
                      onGo={navigate}
                    />
                  ) : view === 'agents' ? (
                    <AgentsView
                      q={normalizedQuery}
                      onConnectTenant={(agentTitle) => {
                        setDialogTitleOverride(null);
                        setConnectAgent(agentTitle || OPEN_SOURCE_AGENTS[0].title);
                        setDialog('agent-connect');
                      }}
                      onOpenSource={(agentTitle) =>
                        showToast(`Open-source deployment guide ready for ${agentTitle}`)
                      }
                    />
                  ) : view === 'inference' ? (
                    <InferenceView q={normalizedQuery} onToast={showToast} />
                  ) : view === 'settings' ? (
                    <SettingsView
                      theme={theme}
                      onTheme={setTheme}
                      accent={accent}
                      onAccent={(hex) => {
                        setAccent(hex);
                        const match = ACCENT_SWATCHES.find((s) => s.hex === hex);
                        showToast(`Accent set to ${match?.label ?? 'custom'}`);
                      }}
                      weekStart={weekStart}
                      onWeekStart={(ws) => {
                        setWeekStart(ws);
                        showToast(`Weeks now start on ${ws === 1 ? 'Monday' : 'Sunday'}`);
                      }}
                      profile={profile}
                      onProfile={setProfile}
                      onToast={showToast}
                    />
                  ) : view === 'support' ? (
                    <SupportView
                      q={normalizedQuery}
                      userEmail={profile.email}
                      onToast={showToast}
                    />
                  ) : (
                    <BlankView id={view} />
                  )}
                </motion.div>
              </AnimatePresence>

              <footer className="mt-8 border-t border-[var(--border)] pt-4 pb-1 text-center text-[13px] text-muted-foreground">
                © 2026 THQ.Digital. All rights reserved.
              </footer>
            </motion.main>
          </div>
        </div>

        <MobileNav view={view} onGo={navigate} />

        <AnimatePresence>
          {dialog ? (
            <ModalDialog
              key={
                dialog +
                (dialogTitleOverride ?? '') +
                (dialog === 'waitlist' ? waitlistWorker : '') +
                (dialog === 'agent-connect' ? connectAgent : '')
              }
              title={dialogConfig[dialog].title}
              submit={dialogConfig[dialog].submit}
              fields={dialogConfig[dialog].fields}
              onClose={() => {
                setDialog(null);
                setDialogTitleOverride(null);
              }}
              onSubmit={(vals) => handleDialogSubmit(dialog, vals)}
            />
          ) : null}
        </AnimatePresence>

        <ConfirmToast message={toast} />
      </div>
    </MotionConfig>
  );
}
