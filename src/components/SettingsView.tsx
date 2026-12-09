import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bell, Check, Moon, Palette, Sun, User } from 'lucide-react';
import { ACCENT_SWATCHES, TIMEZONES } from '../data/workspaceData';
import { Avatar, Card, EASE_OUT, ViewHead } from './Primitives';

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
  const [tab, setTab] = useState<'profile' | 'notify' | 'appearance'>('profile');
  const [draft, setDraft] = useState<ProfileState>(profile);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [saved, setSaved] = useState(false);
  const [toggles, setToggles] = useState<boolean[]>([true, true, true, false]);
  const formId = useId();

  const updateField = <K extends keyof ProfileState>(key: K, value: ProfileState[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { name?: string; email?: string } = {};
    if (!draft.name.trim()) nextErr.name = 'Name is required.';
    if (!draft.email.includes('@')) nextErr.email = 'Enter a valid email address.';
    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      return;
    }
    onProfile({ ...draft, name: draft.name.trim(), email: draft.email.trim() });
    setSaved(true);
    onToast('Profile preferences saved');
    window.setTimeout(() => setSaved(false), 1800);
  };

  const labelCls = 'grid gap-1.5 text-[13.5px] font-medium text-foreground';
  const inputCls =
    'h-11 w-full rounded-[12px] border border-[var(--border)] bg-card px-3.5 text-[14.5px] text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_var(--fy-soft)]';

  const navItems = [
    { id: 'profile' as const, label: 'Profile', icon: User },
    { id: 'notify' as const, label: 'Notifications', icon: Bell },
    { id: 'appearance' as const, label: 'Appearance', icon: Palette },
  ];

  return (
    <>
      <ViewHead
        id="fy-h-settings"
        title="Settings"
        sub="Manage your profile, governance alerts, and workspace appearance."
      />

      <div className="fy-set">
        <Card label="Settings sections" className="p-2 sm:p-3">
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

        <Card label="Settings details">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              {tab === 'profile' ? (
                <form
                  onSubmit={handleSave}
                  onReset={() => {
                    setDraft(profile);
                    setErrors({});
                  }}
                >
                  <div className="flex items-center gap-4 pb-5 border-b border-[var(--border)]">
                    <Avatar name={draft.name || profile.name} tint="#f4c9b4" size={56} />
                    <div>
                      <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
                        {draft.name || profile.name}
                      </h2>
                      <p className="text-[13.5px] text-muted-foreground">{draft.role}</p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className={labelCls}>
                      Full name
                      <input
                        name="name"
                        value={draft.name}
                        maxLength={40}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? `${formId}-en` : undefined}
                        onChange={(e) => updateField('name', e.target.value)}
                        className={inputCls}
                      />
                      {errors.name ? (
                        <em id={`${formId}-en`} className="text-[13px] not-italic text-[var(--fy-rose)]">
                          {errors.name}
                        </em>
                      ) : null}
                    </label>

                    <label className={labelCls}>
                      Email
                      <input
                        name="email"
                        type="email"
                        value={draft.email}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? `${formId}-ee` : undefined}
                        onChange={(e) => updateField('email', e.target.value)}
                        className={inputCls}
                      />
                      {errors.email ? (
                        <em id={`${formId}-ee`} className="text-[13px] not-italic text-[var(--fy-rose)]">
                          {errors.email}
                        </em>
                      ) : null}
                    </label>

                    <label className={labelCls}>
                      Role
                      <input
                        name="role"
                        value={draft.role}
                        maxLength={40}
                        onChange={(e) => updateField('role', e.target.value)}
                        className={inputCls}
                      />
                    </label>

                    <label className={labelCls}>
                      Time zone
                      <select
                        name="tz"
                        value={draft.tz}
                        onChange={(e) => updateField('tz', e.target.value)}
                        className={inputCls}
                      >
                        {TIMEZONES.map((tz) => (
                          <option key={tz} value={tz}>
                            {tz}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className={`${labelCls} sm:col-span-2`}>
                      Bio
                      <textarea
                        name="bio"
                        rows={3}
                        maxLength={200}
                        value={draft.bio}
                        onChange={(e) => updateField('bio', e.target.value)}
                        className={`${inputCls} h-auto resize-none py-3 leading-[1.5]`}
                      />
                    </label>
                  </div>

                  <div className="mt-6 flex justify-end gap-2.5">
                    <button
                      type="reset"
                      className="fy-ghost fy-focus h-11 rounded-full px-5 text-[15px] font-medium"
                    >
                      Discard
                    </button>
                    <button
                      type="submit"
                      className="fy-primary fy-focus relative h-11 min-w-[140px] overflow-hidden rounded-full px-5 text-[15px] font-medium"
                    >
                      <span className="inline-flex items-center justify-center gap-1.5">
                        {saved ? (
                          <>
                            <Check className="h-4 w-4" strokeWidth={2.6} />
                            Saved
                          </>
                        ) : (
                          'Save changes'
                        )}
                      </span>
                    </button>
                  </div>
                </form>
              ) : tab === 'notify' ? (
                <div>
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
                </div>
              ) : (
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
              )}
            </motion.div>
          </AnimatePresence>
        </Card>
      </div>
    </>
  );
}
