import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  Bell,
  Check,
  Copy,
  Eye,
  EyeOff,
  Lock,
  Moon,
  Palette,
  Pencil,
  RefreshCw,
  Search,
  ShieldCheck,
  Sun,
  Trash2,
  User,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  ACCENT_SWATCHES,
  INITIAL_ORG_INVITATIONS,
  INITIAL_ORG_TEAM,
  type OrgInvitation,
  type OrgTeamMember,
} from '../data/workspaceData';
import { Avatar, Card, EASE_OUT, ModalDialog, Seg, ViewHead } from './Primitives';

export interface ProfileState {
  name: string;
  email: string;
  role: string;
  tz: string;
  bio: string;
}

const NOTIFY_ITEMS = [
  { t: 'Policy violation escalations', d: 'Immediate alert when Ritvam pauses a high-risk action' },
  { t: 'Approval queue reminders', d: 'Daily digest of pending human sign-off requests' },
  { t: 'Sutra connector health', d: 'Notify when an MCP adapter or ingestion stream disconnects' },
  { t: 'Audit snapshot exports', d: 'Confirmation when compliance artifacts finish archiving' },
];

const ORG_ID = 'org_thq_9f4a2c8e1b07';
const TENANT_ID = 'tnt_ritvam_7d31e5a04c92';

const TEAM_AVATAR_TINTS = [
  { bg: '#dbe8f5', fg: '#1e4268' },
  { bg: '#d7efe2', fg: '#154d31' },
  { bg: '#f5e7c8', fg: '#5c4110' },
  { bg: '#e8dcf7', fg: '#462a6e' },
];

function emailInitials(email: string): string {
  const local = email.split('@')[0] ?? '';
  const parts = local.split(/[._-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
  }
  return local.slice(0, 2).toUpperCase() || 'U';
}

function SettingsPanel({
  children,
  label,
  className = '',
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <section
      aria-label={label}
      className={`relative min-w-0 rounded-[20px] border border-[#d8ddd9] bg-card p-[18px] dark:border-[#2a362e] sm:p-5 ${className}`}
    >
      {children}
    </section>
  );
}

export function SettingsView({
  theme,
  onTheme,
  accent,
  onAccent,
  weekStart,
  onWeekStart,
  profile,
  onProfile,
  onToast,
}: {
  theme: 'light' | 'dark';
  onTheme: (t: 'light' | 'dark') => void;
  accent: string;
  onAccent: (hex: string) => void;
  weekStart: 0 | 1;
  onWeekStart: (ws: 0 | 1) => void;
  profile: ProfileState;
  onProfile: (p: ProfileState) => void;
  onToast: (msg: string) => void;
}) {
  const [tab, setTab] = useState<'profile' | 'team' | 'notify' | 'appearance'>('profile');
  const [toggles, setToggles] = useState<boolean[]>([true, true, true, false]);

  // Workspace state
  const [orgName, setOrgName] = useState('THQ.Digital');
  const [orgSaved, setOrgSaved] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'org' | 'tenant' | null>(null);

  // Account edit state
  const [editingAccount, setEditingAccount] = useState(false);
  const [accountDraft, setAccountDraft] = useState({ name: profile.name, email: profile.email });

  // Password state
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw] = useState<{ current: boolean; next: boolean; confirm: boolean }>({
    current: false,
    next: false,
    confirm: false,
  });
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwUpdated, setPwUpdated] = useState(false);

  // Team & Invitations state
  const [members, setMembers] = useState<OrgTeamMember[]>(INITIAL_ORG_TEAM);
  const [invitations, setInvitations] = useState<OrgInvitation[]>(INITIAL_ORG_INVITATIONS);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [editAccessMember, setEditAccessMember] = useState<OrgTeamMember | null>(null);
  const [deleteOrgOpen, setDeleteOrgOpen] = useState(false);
  const [refreshingInvites, setRefreshingInvites] = useState(false);
  const [refreshingMemberId, setRefreshingMemberId] = useState<string | null>(null);
  const [teamQuery, setTeamQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [copiedEmailId, setCopiedEmailId] = useState<string | null>(null);

  const formId = useId();

  const labelCls = 'grid gap-1.5 text-[13.5px] font-medium text-foreground';
  const inputCls =
    'h-11 w-full rounded-[12px] border border-[#d8ddd9] bg-card px-3.5 text-[14.5px] text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_var(--fy-soft)] dark:border-[#2a362e]';

  const navItems = [
    { id: 'profile' as const, label: 'Profile', icon: User },
    { id: 'team' as const, label: 'Team', icon: Users },
    { id: 'notify' as const, label: 'Notifications', icon: Bell },
    { id: 'appearance' as const, label: 'Appearance', icon: Palette },
  ];

  const handleCopy = async (kind: 'org' | 'tenant', value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still give feedback.
    }
    setCopiedKey(kind);
    onToast(`${label} copied to clipboard`);
    window.setTimeout(() => setCopiedKey((prev) => (prev === kind ? null : prev)), 1600);
  };

  const handleSaveOrg = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = orgName.trim();
    if (!cleaned) {
      onToast('Organisation name cannot be empty');
      return;
    }
    setOrgName(cleaned);
    setOrgSaved(true);
    onToast(`Organisation name saved (${cleaned})`);
    window.setTimeout(() => setOrgSaved(false), 1800);
  };

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountDraft.email.includes('@')) {
      onToast('Enter a valid email address');
      return;
    }
    onProfile({
      ...profile,
      name: accountDraft.name.trim() || profile.name,
      email: accountDraft.email.trim(),
    });
    setEditingAccount(false);
    onToast('Account details updated');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(null);
    if (!currentPw) {
      setPwError('Enter your current password.');
      return;
    }
    if (newPw.length < 8) {
      setPwError('New password must be at least 8 characters.');
      return;
    }
    if (newPw !== confirmPw) {
      setPwError('New password and confirmation do not match.');
      return;
    }
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    setPwUpdated(true);
    onToast('Password updated successfully');
    window.setTimeout(() => setPwUpdated(false), 2000);
  };

  const handleRefreshInvitations = () => {
    setRefreshingInvites(true);
    window.setTimeout(() => {
      setRefreshingInvites(false);
      onToast('Invitations refreshed');
    }, 500);
  };

  const handleRefreshMember = (member: OrgTeamMember) => {
    setRefreshingMemberId(member.id);
    window.setTimeout(() => {
      setRefreshingMemberId(null);
      onToast(`Synced access status for ${member.email}`);
    }, 500);
  };

  const handleRemoveMember = (member: OrgTeamMember) => {
    setMembers((prev) => prev.filter((m) => m.id !== member.id));
    onToast(`Removed ${member.email} from team`);
  };

  const handleCopyMemberEmail = async (member: OrgTeamMember) => {
    try {
      await navigator.clipboard.writeText(member.email);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still give feedback.
    }
    setCopiedEmailId(member.id);
    onToast(`Copied ${member.email}`);
    window.setTimeout(() => setCopiedEmailId((prev) => (prev === member.id ? null : prev)), 1600);
  };

  const filteredMembers = members.filter((member) => {
    const matchesQuery =
      !teamQuery.trim() || member.email.toLowerCase().includes(teamQuery.trim().toLowerCase());
    const matchesRole = roleFilter === 'all' || member.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || member.status === statusFilter;
    return matchesQuery && matchesRole && matchesStatus;
  });

  const showProfileTeamTabs = tab === 'profile' || tab === 'team';

  return (
    <>
      <ViewHead
        id="fy-h-settings"
        title="Settings"
        sub="Manage your account, team members, governance alerts, and workspace appearance."
      />

      <div className="fy-set">
        <Card
          label="Settings sections"
          className="!border-[#d8ddd9] p-2 dark:!border-[#2a362e] sm:p-3"
        >
          <nav aria-label="Settings sections" className="grid gap-1">
            {navItems.map((item) => {
              const active = tab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`fy-focus relative flex items-center gap-3 rounded-[14px] px-3.5 py-2.5 text-left text-[14.5px] font-medium transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? 'font-semibold text-[var(--fy-text)]'
                      : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="settings-tab-active"
                      transition={{ duration: 0.32, ease: EASE_OUT }}
                      className="pointer-events-none absolute inset-0 rounded-[14px] bg-[var(--fy-soft)]"
                    />
                  ) : null}
                  <Icon className="relative z-[1] h-[18px] w-[18px]" strokeWidth={1.8} />
                  <span className="relative z-[1]">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </Card>

        <div className="grid min-w-0 gap-4">
          {showProfileTeamTabs ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Seg
                id="settings-profile-team-tabs"
                label="Switch between Profile and Team"
                options={[
                  { id: 'profile', label: 'PROFILE' },
                  { id: 'team', label: 'TEAM' },
                ]}
                value={tab}
                onChange={(next) => setTab(next as 'profile' | 'team')}
              />
            </div>
          ) : null}

          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="grid min-w-0 gap-4"
          >
            {tab === 'profile' ? (
              <>
                {/* Account Details Card */}
                <SettingsPanel label="Account details">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Profile</h2>
                        <p className="mt-0.5 text-[14px] text-muted-foreground">
                          Manage your account details.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setAccountDraft({ name: profile.name, email: profile.email });
                          setEditingAccount((v) => !v);
                        }}
                        className="fy-ghost fy-focus h-9 rounded-full px-4 text-[13px] font-medium"
                      >
                        {editingAccount ? 'Cancel' : 'Edit details'}
                      </button>
                    </div>

                    {editingAccount ? (
                      <form onSubmit={handleSaveAccount} className="mt-5 grid gap-4 sm:grid-cols-2">
                        <label className={labelCls}>
                          Full Name
                          <input
                            type="text"
                            value={accountDraft.name}
                            onChange={(e) =>
                              setAccountDraft((prev) => ({ ...prev, name: e.target.value }))
                            }
                            className={inputCls}
                          />
                        </label>
                        <label className={labelCls}>
                          Email
                          <input
                            type="email"
                            value={accountDraft.email}
                            onChange={(e) =>
                              setAccountDraft((prev) => ({ ...prev, email: e.target.value }))
                            }
                            className={inputCls}
                          />
                        </label>
                        <div className="flex justify-end sm:col-span-2">
                          <button
                            type="submit"
                            className="fy-primary fy-focus h-10 rounded-full px-5 text-[14px] font-medium"
                          >
                            Save account
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-[#d8ddd9] bg-muted/40 p-4 dark:border-[#2a362e]">
                        <div className="flex items-center gap-3.5">
                          <Avatar name={profile.name} tint="#000000" textColor="#ffffff" size={48} />
                          <div>
                            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--fy-faint)]">
                              Email
                            </p>
                            <p className="mt-0.5 text-[15px] font-medium text-foreground">
                              {profile.email}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center rounded-full border border-black bg-transparent px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.04em] text-black dark:border-white dark:text-white">
                          member
                        </span>
                      </div>
                    )}
                  </SettingsPanel>

                  {/* Workspace Card */}
                  <SettingsPanel label="Workspace">
                    <div>
                      <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Workspace</h2>
                      <p className="mt-0.5 text-[14px] text-muted-foreground">
                        Manage your organisation details. Use the IDs below when connecting
                        integrations.
                      </p>
                    </div>

                    <form onSubmit={handleSaveOrg} className="mt-5 grid gap-4">
                      <div className="grid gap-1.5">
                        <label htmlFor={`${formId}-org-name`} className="text-[13.5px] font-medium">
                          Organisation Name
                        </label>
                        <div className="flex flex-col gap-2.5 sm:flex-row">
                          <input
                            id={`${formId}-org-name`}
                            type="text"
                            value={orgName}
                            onChange={(e) => setOrgName(e.target.value)}
                            placeholder="Organisation Name"
                            className={`${inputCls} flex-1`}
                          />
                          <button
                            type="submit"
                            className="fy-primary fy-focus inline-flex h-11 min-w-[108px] items-center justify-center gap-1.5 rounded-[12px] px-5 text-[14px] font-medium"
                          >
                            {orgSaved ? (
                              <>
                                <Check className="h-4 w-4" strokeWidth={2.5} />
                                Saved
                              </>
                            ) : (
                              'Save'
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-1.5">
                          <label htmlFor={`${formId}-org-id`} className="text-[13.5px] font-medium">
                            Organisation ID
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              id={`${formId}-org-id`}
                              type="text"
                              readOnly
                              value={ORG_ID}
                              className={`${inputCls} bg-muted/50 font-mono text-[13.5px] text-muted-foreground`}
                            />
                            <button
                              type="button"
                              onClick={() => handleCopy('org', ORG_ID, 'Organisation ID')}
                              aria-label="Copy Organisation ID"
                              title="Copy Organisation ID"
                              className="fy-focus grid h-11 w-11 flex-none place-items-center rounded-[12px] border border-[#d8ddd9] bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground dark:border-[#2a362e]"
                            >
                              {copiedKey === 'org' ? (
                                <Check className="h-4 w-4 text-[var(--fy-mark)]" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="grid gap-1.5">
                          <label
                            htmlFor={`${formId}-tenant-id`}
                            className="text-[13.5px] font-medium"
                          >
                            Tenant ID
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              id={`${formId}-tenant-id`}
                              type="text"
                              readOnly
                              value={TENANT_ID}
                              className={`${inputCls} bg-muted/50 font-mono text-[13.5px] text-muted-foreground`}
                            />
                            <button
                              type="button"
                              onClick={() => handleCopy('tenant', TENANT_ID, 'Tenant ID')}
                              aria-label="Copy Tenant ID"
                              title="Copy Tenant ID"
                              className="fy-focus grid h-11 w-11 flex-none place-items-center rounded-[12px] border border-[#d8ddd9] bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground dark:border-[#2a362e]"
                            >
                              {copiedKey === 'tenant' ? (
                                <Check className="h-4 w-4 text-[var(--fy-mark)]" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </SettingsPanel>

                  {/* Change Password Card */}
                  <SettingsPanel label="Change Password">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[var(--fy-soft)] text-[var(--fy-mark)]">
                        <Lock className="h-4 w-4" />
                      </span>
                      <div>
                        <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
                          Change Password
                        </h2>
                        <p className="text-[13.5px] text-muted-foreground">
                          Update your account password to keep your access secure.
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handleChangePassword} className="mt-5 grid gap-4 sm:grid-cols-3">
                      <label className={labelCls}>
                        Current Password
                        <div className="relative">
                          <input
                            type={showPw.current ? 'text' : 'password'}
                            value={currentPw}
                            onChange={(e) => {
                              setCurrentPw(e.target.value);
                              setPwError(null);
                            }}
                            placeholder="••••••••"
                            className={`${inputCls} pr-10`}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setShowPw((p) => ({ ...p, current: !p.current }))
                            }
                            aria-label={showPw.current ? 'Hide current password' : 'Show current password'}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground"
                          >
                            {showPw.current ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </label>

                      <label className={labelCls}>
                        New Password
                        <div className="relative">
                          <input
                            type={showPw.next ? 'text' : 'password'}
                            value={newPw}
                            onChange={(e) => {
                              setNewPw(e.target.value);
                              setPwError(null);
                            }}
                            placeholder="Min. 8 characters"
                            className={`${inputCls} pr-10`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPw((p) => ({ ...p, next: !p.next }))}
                            aria-label={showPw.next ? 'Hide new password' : 'Show new password'}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground"
                          >
                            {showPw.next ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </label>

                      <label className={labelCls}>
                        Confirm New Password
                        <div className="relative">
                          <input
                            type={showPw.confirm ? 'text' : 'password'}
                            value={confirmPw}
                            onChange={(e) => {
                              setConfirmPw(e.target.value);
                              setPwError(null);
                            }}
                            placeholder="Re-enter password"
                            className={`${inputCls} pr-10`}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setShowPw((p) => ({ ...p, confirm: !p.confirm }))
                            }
                            aria-label={showPw.confirm ? 'Hide confirm password' : 'Show confirm password'}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground"
                          >
                            {showPw.confirm ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </label>

                      {pwError ? (
                        <p className="text-[13px] font-medium text-[var(--fy-rose)] sm:col-span-3">
                          {pwError}
                        </p>
                      ) : null}

                      <div className="flex items-center justify-end gap-3 sm:col-span-3">
                        <button
                          type="submit"
                          className="fy-primary fy-focus inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14.5px] font-medium"
                        >
                          {pwUpdated ? (
                            <>
                              <Check className="h-4 w-4" strokeWidth={2.5} />
                              Password Updated
                            </>
                          ) : (
                            'Update Password'
                          )}
                        </button>
                      </div>
                    </form>
                  </SettingsPanel>
                </>
              ) : tab === 'team' ? (
                <>
                  {/* Team Section */}
                  <SettingsPanel label="Team members">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Team</h2>
                        <p className="mt-0.5 text-[14px] text-muted-foreground">
                          Manage team members, roles and app access.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setInviteOpen(true)}
                        className="fy-primary fy-focus inline-flex h-10 items-center gap-2 rounded-[12px] px-4 text-[13px] font-semibold uppercase tracking-[0.04em]"
                      >
                        <UserPlus className="h-4 w-4" />
                        Invite User
                      </button>
                    </div>

                    {/* Search & Filter Toolbar */}
                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="relative min-w-0 flex-1 sm:max-w-[300px]">
                        <Search
                          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={teamQuery}
                          onChange={(e) => setTeamQuery(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Escape') setTeamQuery('');
                          }}
                          placeholder="Search by email..."
                          aria-label="Search team members by email"
                          className="h-9 w-full rounded-[10px] border border-[#d8ddd9] bg-[var(--card)] pl-9 pr-3 text-[13.5px] text-[var(--foreground)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--fy-faint)] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_var(--fy-soft)] dark:border-[#2a362e] [&::-webkit-search-cancel-button]:hidden"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label="Filter by role"
                          value={roleFilter}
                          onChange={(e) => setRoleFilter(e.target.value)}
                          className="fy-focus h-9 rounded-[10px] border border-[#d8ddd9] bg-[var(--card)] px-3 text-[13px] font-medium text-[var(--foreground)] outline-none dark:border-[#2a362e]"
                        >
                          <option value="all">All Roles</option>
                          <option value="Admin (Owner)">Admin (Owner)</option>
                          <option value="Admin">Admin</option>
                          <option value="Member">Member</option>
                        </select>
                        <select
                          aria-label="Filter by status"
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                          className="fy-focus h-9 rounded-[10px] border border-[#d8ddd9] bg-[var(--card)] px-3 text-[13px] font-medium text-[var(--foreground)] outline-none dark:border-[#2a362e]"
                        >
                          <option value="all">All Statuses</option>
                          <option value="ACTIVE">Active</option>
                          <option value="SUSPENDED">Suspended</option>
                        </select>
                      </div>
                    </div>

                    <div className="mt-3.5 overflow-x-auto rounded-[14px] border border-[#d8ddd9] dark:border-[#2a362e]">
                      <table className="w-full min-w-[780px] border-collapse text-left">
                        <thead>
                          <tr className="border-b border-[#d8ddd9] bg-black/[0.025] text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted-foreground dark:border-[#2a362e] dark:bg-white/[0.03]">
                            <th className="px-4 py-3 whitespace-nowrap">Email</th>
                            <th className="px-4 py-3 whitespace-nowrap">Role</th>
                            <th className="px-4 py-3 whitespace-nowrap">App Access</th>
                            <th className="px-4 py-3 whitespace-nowrap">Status</th>
                            <th className="px-4 py-3 text-right whitespace-nowrap">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#d8ddd9] text-[14px] dark:divide-[#2a362e]">
                          {filteredMembers.length === 0 ? (
                            <tr>
                              <td
                                colSpan={5}
                                className="px-4 py-8 text-center text-[13.5px] text-muted-foreground"
                              >
                                <div className="flex flex-col items-center gap-2">
                                  <span>No team members match your filters.</span>
                                  {(teamQuery || roleFilter !== 'all' || statusFilter !== 'all') ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setTeamQuery('');
                                        setRoleFilter('all');
                                        setStatusFilter('all');
                                      }}
                                      className="fy-focus rounded-lg border border-[#d8ddd9] bg-[var(--card)] px-3 py-1 text-[12.5px] font-medium text-foreground transition-colors hover:bg-[var(--muted)] dark:border-[#2a362e]"
                                    >
                                      Clear filters
                                    </button>
                                  ) : null}
                                </div>
                              </td>
                            </tr>
                          ) : (
                            filteredMembers.map((member, idx) => {
                              const avatarTint = TEAM_AVATAR_TINTS[idx % TEAM_AVATAR_TINTS.length];
                              const tooltipPos = idx === 0 ? 'top-full mt-1.5' : 'bottom-full mb-1.5';

                              return (
                                <tr
                                  key={member.id}
                                  className="group/row transition-colors hover:bg-black/[0.025] dark:hover:bg-white/[0.035]"
                                >
                                  <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                                    <div className="flex items-center gap-2.5">
                                      <span
                                        aria-hidden="true"
                                        className="grid h-8 w-8 flex-none place-items-center rounded-full text-[11.5px] font-semibold tracking-[0.02em]"
                                        style={{
                                          backgroundColor: avatarTint.bg,
                                          color: avatarTint.fg,
                                        }}
                                      >
                                        {emailInitials(member.email)}
                                      </span>
                                      <span className="font-medium text-foreground">
                                        {member.email}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => handleCopyMemberEmail(member)}
                                        aria-label={`Copy ${member.email}`}
                                        title={`Copy ${member.email}`}
                                        className={`fy-focus grid h-7 w-7 flex-none place-items-center rounded-md text-muted-foreground transition-[opacity,background-color,color] hover:bg-[var(--muted)] hover:text-foreground ${
                                          copiedEmailId === member.id
                                            ? 'opacity-100 text-[var(--fy-mark)]'
                                            : 'opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100'
                                        }`}
                                      >
                                        {copiedEmailId === member.id ? (
                                          <Check className="h-3.5 w-3.5" />
                                        ) : (
                                          <Copy className="h-3.5 w-3.5" />
                                        )}
                                      </button>
                                    </div>
                                  </td>

                                  <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                                    {member.isOwner ? (
                                      <div className="group/owner relative inline-flex items-center">
                                        <span
                                          tabIndex={0}
                                          title="Organisation owner role cannot be changed"
                                          aria-label="Admin (Owner) — Organisation owner role cannot be changed"
                                          className="fy-focus inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--fy-mark)]/30 bg-[var(--fy-soft)] px-2.5 py-1 text-[12.5px] font-semibold text-[var(--fy-text)]"
                                        >
                                          <ShieldCheck className="h-3.5 w-3.5 flex-none" />
                                          {member.role}
                                        </span>
                                        <span
                                          role="tooltip"
                                          className={`pointer-events-none absolute left-0 z-20 whitespace-nowrap rounded-lg bg-[var(--foreground)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--card)] opacity-0 shadow-md transition-opacity group-hover/owner:opacity-100 group-focus-within/owner:opacity-100 ${tooltipPos}`}
                                        >
                                          Organisation owner role cannot be changed
                                        </span>
                                      </div>
                                    ) : (
                                      <select
                                        aria-label={`Role for ${member.email}`}
                                        value={member.role}
                                        onChange={(e) => {
                                          const nextRole = e.target.value as 'Member' | 'Admin';
                                          setMembers((prev) =>
                                            prev.map((m) =>
                                              m.id === member.id ? { ...m, role: nextRole } : m,
                                            ),
                                          );
                                          onToast(`Updated ${member.email} role to ${nextRole}`);
                                        }}
                                        className="fy-focus h-9 whitespace-nowrap rounded-[10px] border border-[#d8ddd9] bg-[var(--card)] px-3 text-[13.5px] font-medium text-[var(--foreground)] outline-none dark:border-[#2a362e]"
                                      >
                                        <option value="Member">Member</option>
                                        <option value="Admin">Admin</option>
                                      </select>
                                    )}
                                  </td>

                                  <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                                    {member.appAccess === 'All apps' ? (
                                      <span className="inline-flex items-center whitespace-nowrap rounded-full border border-[#d8ddd9] bg-[#f1f3f1] px-2.5 py-0.5 text-[11.5px] font-semibold tracking-[0.02em] text-[#3a433d] dark:border-[#2a362e] dark:bg-white/[0.08] dark:text-[#d2dbd5]">
                                        All apps
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center whitespace-nowrap rounded-full border border-[#b9cde2] bg-[#edf4fb] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#285c8f] dark:border-[#355372] dark:bg-[#1a2c3f] dark:text-[#9dc2e6]">
                                        {member.appAccess}
                                      </span>
                                    )}
                                  </td>

                                  <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                                    <span
                                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] ${
                                        member.status === 'ACTIVE'
                                          ? 'border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-400'
                                          : 'border-[var(--fy-rose)]/35 bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]'
                                      }`}
                                    >
                                      <span
                                        aria-hidden="true"
                                        className={`h-1.5 w-1.5 rounded-full ${
                                          member.status === 'ACTIVE'
                                            ? 'bg-emerald-500'
                                            : 'bg-[var(--fy-rose)]'
                                        }`}
                                      />
                                      {member.status}
                                    </span>
                                  </td>

                                  <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                                    <div className="flex items-center justify-end gap-1.5">
                                      {!member.isOwner ? (
                                        <button
                                          type="button"
                                          onClick={() => setEditAccessMember(member)}
                                          className="fy-focus inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[9px] border border-[#d8ddd9] bg-[var(--card)] px-2.5 text-[12.5px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)] dark:border-[#2a362e]"
                                        >
                                          <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                                          Edit access
                                        </button>
                                      ) : null}

                                      <div className="group/sync relative inline-flex">
                                        <button
                                          type="button"
                                          onClick={() => handleRefreshMember(member)}
                                          aria-label={`Sync permissions for ${member.email}`}
                                          title="Sync permissions"
                                          className="fy-focus grid h-8 w-8 flex-none place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-[var(--muted)] hover:text-foreground"
                                        >
                                          <RefreshCw
                                            className={`h-4 w-4 ${
                                              refreshingMemberId === member.id ? 'animate-spin' : ''
                                            }`}
                                          />
                                        </button>
                                        <span
                                          role="tooltip"
                                          className={`pointer-events-none absolute right-0 z-20 whitespace-nowrap rounded-lg bg-[var(--foreground)] px-2 py-1 text-[11px] font-medium text-[var(--card)] opacity-0 shadow-md transition-opacity group-hover/sync:opacity-100 group-focus-within/sync:opacity-100 ${tooltipPos}`}
                                        >
                                          Sync permissions
                                        </span>
                                      </div>

                                      {!member.isOwner ? (
                                        <div className="group/remove relative inline-flex">
                                          <button
                                            type="button"
                                            onClick={() => handleRemoveMember(member)}
                                            aria-label={`Remove ${member.email}`}
                                            title="Remove user"
                                            className="fy-focus grid h-8 w-8 flex-none place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-[var(--fy-rose-bg)] hover:text-[var(--fy-rose)]"
                                          >
                                            <Trash2 className="h-4 w-4" />
                                          </button>
                                          <span
                                            role="tooltip"
                                            className={`pointer-events-none absolute right-0 z-20 whitespace-nowrap rounded-lg bg-[var(--foreground)] px-2 py-1 text-[11px] font-medium text-[var(--card)] opacity-0 shadow-md transition-opacity group-hover/remove:opacity-100 group-focus-within/remove:opacity-100 ${tooltipPos}`}
                                          >
                                            Remove user
                                          </span>
                                        </div>
                                      ) : (
                                        <span aria-hidden="true" className="h-8 w-8 flex-none" />
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  </SettingsPanel>

                  {/* Invitations Section */}
                  <SettingsPanel label="Invitations">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
                          Invitations
                        </h2>
                        <p className="mt-0.5 text-[14px] text-muted-foreground">
                          Pending and past invitations sent by your organisation.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleRefreshInvitations}
                        className="fy-focus inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <RefreshCw
                          className={`h-4 w-4 ${refreshingInvites ? 'animate-spin' : ''}`}
                        />
                        Refresh
                      </button>
                    </div>

                    <div className="mt-5 overflow-x-auto rounded-[14px] border border-[#d8ddd9] dark:border-[#2a362e]">
                      <table className="w-full min-w-[680px] border-collapse text-left">
                        <thead>
                          <tr className="border-b border-[#d8ddd9] bg-muted/50 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted-foreground dark:border-[#2a362e]">
                            <th className="px-4 py-3">Email</th>
                            <th className="px-4 py-3">Role</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Sent</th>
                            <th className="px-4 py-3">Type</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#d8ddd9] text-[14px] dark:divide-[#2a362e]">
                          {invitations.map((inv) => {
                            const statusCls =
                              inv.status === 'ACCEPTED'
                                ? 'border-[var(--fy-mark)]/35 bg-[var(--fy-soft)] text-[var(--fy-mark)]'
                                : inv.status === 'DECLINED'
                                  ? 'border-[var(--fy-rose)]/35 bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]'
                                  : 'border-[var(--fy-amber)]/35 bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]';

                            return (
                              <tr
                                key={inv.id}
                                className="transition-colors hover:bg-muted/30"
                              >
                                <td className="px-4 py-4 font-medium text-foreground">
                                  {inv.email}
                                </td>
                                <td className="px-4 py-4 text-muted-foreground">{inv.role}</td>
                                <td className="px-4 py-4">
                                  <span
                                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] ${statusCls}`}
                                  >
                                    {inv.status}
                                  </span>
                                </td>
                                <td className="px-4 py-4 text-muted-foreground">{inv.sent}</td>
                                <td className="px-4 py-4">
                                  {inv.type === 'CROSS-ORG INVITE' ? (
                                    <span className="inline-flex items-center rounded-full border border-[var(--fy-amber)]/35 bg-[var(--fy-amber-bg)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--fy-amber)]">
                                      CROSS-ORG INVITE
                                    </span>
                                  ) : (
                                    <span className="text-[11.5px] font-medium uppercase tracking-[0.04em] text-muted-foreground">
                                      NEW USER
                                    </span>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </SettingsPanel>

                  {/* Danger Zone */}
                  <SettingsPanel
                    label="Danger Zone"
                    className="border-[var(--fy-rose)]/35 bg-[var(--fy-rose-bg)]/35"
                  >
                    <div className="flex items-center gap-2 text-[var(--fy-rose)]">
                      <AlertTriangle className="h-[18px] w-[18px]" strokeWidth={2} />
                      <h2 className="text-[18px] font-semibold tracking-[-0.02em]">
                        Danger Zone
                      </h2>
                    </div>
                    <p className="mt-2 text-[14px] text-muted-foreground">
                      Permanently delete your organisation and remove all team members. This action
                      is irreversible.
                    </p>
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => setDeleteOrgOpen(true)}
                        className="fy-focus inline-flex h-10 items-center rounded-[10px] border border-[var(--fy-rose)]/50 bg-card px-4 text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[var(--fy-rose)] transition-colors hover:bg-[var(--fy-rose-bg)]"
                      >
                        Delete Organisation
                      </button>
                    </div>
                  </SettingsPanel>
                </>
              ) : tab === 'notify' ? (
                <SettingsPanel label="Notifications">
                  <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Notifications</h2>
                  <p className="mt-0.5 text-[14px] text-muted-foreground">
                    Choose which governance and context signals reach you.
                  </p>
                  <ul className="mt-4 divide-y divide-[var(--border)]">
                    {NOTIFY_ITEMS.map((item, idx) => {
                      const on = toggles[idx];
                      return (
                        <li
                          key={item.t}
                          className="flex items-center justify-between gap-4 py-4 first:pt-2 last:pb-1"
                        >
                          <div>
                            <p className="text-[15px] font-medium text-foreground">{item.t}</p>
                            <p className="text-[13px] text-muted-foreground">{item.d}</p>
                          </div>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={on}
                            aria-label={item.t}
                            onClick={() => {
                              setToggles((prev) => prev.map((v, i) => (i === idx ? !v : v)));
                              onToast(`${item.t} ${on ? 'off' : 'on'}`);
                            }}
                            className={`fy-focus relative h-7 w-12 flex-none rounded-full transition-colors ${
                              on ? 'bg-[var(--fy-700)]' : 'bg-[var(--border)]'
                            }`}
                          >
                            <span
                              className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                                on ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </SettingsPanel>
              ) : (
                <SettingsPanel label="Appearance">
                  <div className="grid gap-7">
                    <div>
                      <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Appearance</h2>
                      <p className="mt-0.5 text-[14px] text-muted-foreground">
                        The theme and accent re-tint the whole workspace.
                      </p>
                    </div>

                    {/* Theme */}
                    <div className="grid gap-2.5">
                      <p className="text-[14px] font-medium">Theme</p>
                      <div className="flex flex-wrap gap-2.5">
                        {[
                          { id: 'light' as const, label: 'Light', icon: Sun },
                          { id: 'dark' as const, label: 'Dark', icon: Moon },
                        ].map((opt) => {
                          const active = theme === opt.id;
                          const Icon = opt.icon;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => onTheme(opt.id)}
                              className={`fy-focus inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors ${
                                active
                                  ? 'fy-primary'
                                  : 'border border-[var(--border)] bg-card text-foreground hover:bg-muted'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Accent */}
                    <div className="grid gap-2.5">
                      <p className="text-[14px] font-medium">Accent</p>
                      <div className="flex flex-wrap gap-2.5">
                        {ACCENT_SWATCHES.map((sw) => {
                          const active = accent === sw.hex;
                          return (
                            <button
                              key={sw.hex}
                              type="button"
                              aria-pressed={active}
                              onClick={() => onAccent(sw.hex)}
                              className={`fy-focus inline-flex h-11 items-center gap-2.5 rounded-full px-4 text-sm font-medium transition-colors ${
                                active
                                  ? 'border-2 border-[var(--fy-600)] bg-[var(--fy-soft)] text-foreground'
                                  : 'border border-[var(--border)] bg-card text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className="h-4 w-4 rounded-full"
                                style={{ background: sw.hex }}
                              />
                              {sw.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Week starts on */}
                    <div className="grid gap-2.5">
                      <p className="text-[14px] font-medium">Week starts on</p>
                      <div className="flex flex-wrap gap-2.5">
                        {[
                          { id: 0 as const, label: 'Sunday' },
                          { id: 1 as const, label: 'Monday' },
                        ].map((opt) => {
                          const active = weekStart === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => onWeekStart(opt.id)}
                              className={`fy-focus inline-flex h-11 items-center rounded-full px-5 text-sm font-medium transition-colors ${
                                active
                                  ? 'fy-primary'
                                  : 'border border-[var(--border)] bg-card text-foreground hover:bg-muted'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </SettingsPanel>
              )}
          </motion.div>
        </div>
      </div>

      {/* Invite User Modal */}
      <AnimatePresence>
        {inviteOpen ? (
          <ModalDialog
            title="Invite User"
            submit="Send Invite"
            fields={[
              {
                name: 'email',
                label: 'Email address',
                type: 'text',
                value: '',
                placeholder: 'colleague@technology-hq.com',
              },
              {
                name: 'role',
                label: 'Role',
                type: 'select',
                value: 'Member',
                options: ['Member', 'Admin'],
              },
              {
                name: 'appAccess',
                label: 'App access',
                type: 'select',
                value: 'RITVAM (PREMIUM)',
                options: ['RITVAM (PREMIUM)', 'All apps', 'SUTRA CONTEXT', 'MIRA INFERENCE'],
              },
              {
                name: 'type',
                label: 'Invite type',
                type: 'select',
                value: 'NEW USER',
                options: ['NEW USER', 'CROSS-ORG INVITE'],
              },
            ]}
            onClose={() => setInviteOpen(false)}
            onSubmit={(vals) => {
              const email = vals.email.trim();
              if (!email.includes('@')) {
                onToast('Enter a valid email address');
                return;
              }
              const newInvite: OrgInvitation = {
                id: `oi-${Date.now()}`,
                email,
                role: (vals.role as 'Member' | 'Admin') || 'Member',
                status: 'PENDING',
                sent: 'Dec 9, 2026',
                type: (vals.type as 'NEW USER' | 'CROSS-ORG INVITE') || 'NEW USER',
              };
              setInvitations((prev) => [newInvite, ...prev]);
              setInviteOpen(false);
              onToast(`Invitation sent to ${email}`);
            }}
          />
        ) : null}
      </AnimatePresence>

      {/* Edit App Access Modal */}
      <AnimatePresence>
        {editAccessMember ? (
          <ModalDialog
            title={`Edit Access — ${editAccessMember.email}`}
            submit="Save access"
            fields={[
              {
                name: 'appAccess',
                label: 'App access level',
                type: 'select',
                value: editAccessMember.appAccess,
                options: ['RITVAM (PREMIUM)', 'All apps', 'SUTRA CONTEXT', 'MIRA INFERENCE'],
              },
            ]}
            onClose={() => setEditAccessMember(null)}
            onSubmit={(vals) => {
              const nextAccess = vals.appAccess;
              setMembers((prev) =>
                prev.map((m) =>
                  m.id === editAccessMember.id ? { ...m, appAccess: nextAccess } : m,
                ),
              );
              onToast(`Updated app access for ${editAccessMember.email}`);
              setEditAccessMember(null);
            }}
          />
        ) : null}
      </AnimatePresence>

      {/* Delete Organisation Confirmation Modal */}
      <AnimatePresence>
        {deleteOrgOpen ? (
          <ModalDialog
            title="Delete Organisation"
            submit="Confirm Delete"
            fields={[
              {
                name: 'confirmName',
                label: `Type "${orgName}" to permanently delete this organisation`,
                type: 'text',
                value: '',
                placeholder: orgName,
              },
            ]}
            onClose={() => setDeleteOrgOpen(false)}
            onSubmit={(vals) => {
              if (vals.confirmName.trim() !== orgName) {
                onToast(`Organisation name did not match "${orgName}"`);
                return;
              }
              setDeleteOrgOpen(false);
              onToast(`Organisation deletion scheduled for ${orgName}`);
            }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
