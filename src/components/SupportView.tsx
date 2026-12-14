import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, Plus, ShieldCheck, Ticket, X } from 'lucide-react';
import { Card, EASE_OUT, HighlightText, ModalDialog, ViewHead } from './Primitives';

interface SupportTicket {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  application: string;
  subject: string;
  message: string;
  status: 'OPEN' | 'RESOLVED';
  createdAt: string;
}

const APPLICATION_OPTIONS = [
  'Ritvam Governance',
  'Sutra Context Layer',
  'MIRA Inference',
  'PitchCraft',
  'SmartRFP',
  'ContentStudio',
  'VerifyAgent',
  'Portal & Billing',
];

function RaiseTicketModal({
  userEmail,
  onClose,
  onSubmit,
}: {
  userEmail: string;
  onClose: () => void;
  onSubmit: (data: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => void;
}) {
  const headingId = useId();
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState(userEmail);
  const [phone, setPhone] = useState('');
  const [application, setApplication] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [showPrivacyNote, setShowPrivacyNote] = useState(false);

  useEffect(() => {
    firstInputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const inputClass =
    'mt-1.5 h-11 w-full rounded-[12px] border border-[#d8ddd9] bg-[var(--card)] px-3.5 text-[14.5px] text-[var(--foreground)] outline-none transition-[box-shadow,border-color] placeholder:text-[var(--fy-faint)] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_var(--fy-soft)] dark:border-[#2a362e]';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 grid place-items-center bg-[rgb(13_20_15/0.45)] p-4 backdrop-blur-[2px]"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.28, ease: EASE_OUT }}
        className="fy-scroll max-h-[92dvh] w-full max-w-[560px] overflow-y-auto rounded-[22px] border border-[#d8ddd9] bg-[var(--card)] p-6 text-[var(--card-foreground)] shadow-[var(--fy-pop)] dark:border-[#2a362e]"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id={headingId} className="text-[21px] font-semibold tracking-[-0.025em]">
              Raise a Ticket
            </h2>
            <p className="mt-1 text-[13.5px] text-muted-foreground">
              Describe your issue and we&apos;ll get back to you within 24 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="fy-focus grid h-9 w-9 flex-none place-items-center rounded-full text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit({
              fullName: fullName.trim(),
              companyName: companyName.trim(),
              email: email.trim(),
              phone: phone.trim(),
              application,
              subject: subject.trim(),
              message: message.trim(),
            });
          }}
          className="mt-5 grid gap-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid text-[13.5px] font-medium text-foreground">
              <span>
                Full Name <span className="text-[var(--fy-rose)]">*</span>
              </span>
              <input
                ref={firstInputRef}
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className={inputClass}
              />
            </label>

            <label className="grid text-[13.5px] font-medium text-foreground">
              <span>Company Name</span>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Enter company name"
                className={inputClass}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid text-[13.5px] font-medium text-foreground">
              <span>
                Email Address <span className="text-[var(--fy-rose)]">*</span>
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={inputClass}
              />
            </label>

            <label className="grid text-[13.5px] font-medium text-foreground">
              <span>
                Phone Number <span className="text-[var(--fy-rose)]">*</span>
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className={inputClass}
              />
            </label>
          </div>

          <label className="grid text-[13.5px] font-medium text-foreground">
            <span>
              Application <span className="text-[var(--fy-rose)]">*</span>
            </span>
            <select
              required
              value={application}
              onChange={(e) => setApplication(e.target.value)}
              className={`${inputClass} ${!application ? 'text-[var(--fy-faint)]' : ''}`}
            >
              <option value="" disabled>
                Select application
              </option>
              {APPLICATION_OPTIONS.map((app) => (
                <option key={app} value={app} className="text-[var(--foreground)]">
                  {app}
                </option>
              ))}
            </select>
          </label>

          <label className="grid text-[13.5px] font-medium text-foreground">
            <span>
              Subject <span className="text-[var(--fy-rose)]">*</span>
            </span>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="What can we help you with?"
              className={inputClass}
            />
          </label>

          <label className="grid text-[13.5px] font-medium text-foreground">
            <span>
              Your Message <span className="text-[var(--fy-rose)]">*</span>
            </span>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us more about your issue..."
              className={`${inputClass} h-auto resize-none py-2.5`}
            />
          </label>

          <div className="mt-1 flex flex-col gap-3">
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="fy-ghost fy-focus h-11 rounded-full px-5 text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="fy-primary fy-focus h-11 rounded-full px-6 text-sm font-medium"
              >
                Submit Ticket
              </button>
            </div>

            <p className="text-center text-[12px] leading-[1.5] text-muted-foreground">
              Your information is safe with us. Please review our{' '}
              <button
                type="button"
                onClick={() => setShowPrivacyNote((prev) => !prev)}
                className="font-medium text-[var(--fy-mark)] underline underline-offset-2 transition-colors hover:text-[var(--fy-text)]"
              >
                Privacy Policy
              </button>{' '}
              for details on how we handle your data.
            </p>

            {showPrivacyNote ? (
              <div className="flex items-start gap-2.5 rounded-[12px] border border-[#d8ddd9] bg-[var(--muted)] px-3.5 py-2.5 text-[12px] leading-[1.5] text-muted-foreground dark:border-[#2a362e]">
                <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-[var(--fy-mark)]" />
                <span>
                  Ticket details are encrypted in transit and used strictly by THQ.Digital support
                  engineers to resolve your request in compliance with SOC 2, ISO 27001, and DPDP
                  policies.
                </span>
              </div>
            ) : null}
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export function SupportView({
  q,
  userEmail,
  onToast,
}: {
  q: string;
  userEmail: string;
  onToast: (msg: string) => void;
}) {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  const visibleTickets = q
    ? tickets.filter((t) =>
        `${t.id} ${t.fullName} ${t.companyName} ${t.application} ${t.subject} ${t.message}`
          .toLowerCase()
          .includes(q),
      )
    : tickets;

  return (
    <>
      <ViewHead
        id="fy-h-support"
        title="Support"
        sub="Submit support tickets, reach our team directly, and track past requests."
      />

      <div className="grid gap-4">
        {/* Support Actions */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card
            label="Create New Ticket"
            className="flex flex-col justify-between gap-4 !border-[#d8ddd9] dark:!border-[#2a362e]"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-[var(--fy-soft)] text-[var(--fy-mark)]">
                  <Ticket className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </span>
                <h2 className="text-[18px] font-semibold tracking-[-0.02em]">
                  Create New Ticket
                </h2>
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-muted-foreground">
                Report an issue, request a connector, or escalate a governance question.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => setTicketModalOpen(true)}
                className="fy-primary fy-focus inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[14.5px] font-medium"
              >
                <Plus className="h-[17px] w-[17px]" strokeWidth={2.2} />
                Create New Ticket
              </button>
            </div>
          </Card>

          <Card
            label="Connect on WhatsApp"
            className="flex flex-col justify-between gap-4 !border-[#d8ddd9] dark:!border-[#2a362e]"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-[var(--fy-soft)] text-[var(--fy-mark)]">
                  <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </span>
                <h2 className="text-[18px] font-semibold tracking-[-0.02em]">
                  Connect on WhatsApp
                </h2>
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-muted-foreground">
                Chat directly with our enterprise support desk for urgent assistance.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => setWhatsappOpen(true)}
                className="fy-ghost fy-focus inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[14.5px] font-medium"
              >
                <MessageCircle className="h-[17px] w-[17px]" strokeWidth={2} />
                Connect on WhatsApp
              </button>
            </div>
          </Card>
        </div>

        {/* PAST TICKETS */}
        <Card label="Past Tickets" className="!border-[#d8ddd9] dark:!border-[#2a362e]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--fy-faint)]">
              PAST TICKETS
            </h2>
            {tickets.length > 0 ? (
              <span className="rounded-full bg-[var(--fy-soft)] px-2.5 py-0.5 text-[11.5px] font-semibold text-[var(--fy-text)]">
                {tickets.length} {tickets.length === 1 ? 'ticket' : 'tickets'}
              </span>
            ) : null}
          </div>

          {visibleTickets.length === 0 ? (
            <div className="mt-4 flex min-h-[200px] flex-col items-center justify-center rounded-[16px] border border-dashed border-[#d8ddd9] bg-muted/35 p-6 text-center dark:border-[#2a362e]">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--fy-soft)] text-[var(--fy-mark)]">
                <Ticket className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <p className="mt-3 text-[14.5px] text-muted-foreground">
                {tickets.length === 0
                  ? 'No tickets yet. Create one above if you need help.'
                  : 'No past tickets match your search.'}
              </p>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto rounded-[14px] border border-[#d8ddd9] dark:border-[#2a362e]">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#d8ddd9] bg-muted/50 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted-foreground dark:border-[#2a362e]">
                    <th className="px-4 py-3">Ticket</th>
                    <th className="px-4 py-3">Application</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Created</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d8ddd9] text-[14px] dark:divide-[#2a362e]">
                  {visibleTickets.map((ticket) => (
                    <tr key={ticket.id} className="transition-colors hover:bg-muted/30">
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-foreground">
                          <span className="mr-2 font-mono text-xs text-muted-foreground">
                            {ticket.id}
                          </span>
                          <HighlightText text={ticket.subject} q={q} />
                        </p>
                        {ticket.message ? (
                          <p className="mt-0.5 line-clamp-1 text-[13px] text-muted-foreground">
                            <HighlightText text={ticket.message} q={q} />
                          </p>
                        ) : null}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-muted-foreground">
                        <span className="inline-flex items-center rounded-full border border-[#d8ddd9] bg-muted/60 px-2.5 py-0.5 text-[12px] font-medium text-foreground dark:border-[#2a362e]">
                          <HighlightText text={ticket.application} q={q} />
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[13px] text-muted-foreground">
                        <p className="font-medium text-foreground">
                          <HighlightText text={ticket.fullName} q={q} />
                          {ticket.companyName ? ` · ${ticket.companyName}` : ''}
                        </p>
                        <p className="text-[12px] text-muted-foreground">{ticket.email}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--fy-mark)]/35 bg-[var(--fy-soft)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--fy-mark)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--fy-mark)]" />
                          {ticket.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-muted-foreground">
                        {ticket.createdAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Raise a Ticket Modal */}
      <AnimatePresence>
        {ticketModalOpen ? (
          <RaiseTicketModal
            userEmail={userEmail}
            onClose={() => setTicketModalOpen(false)}
            onSubmit={(data) => {
              const newTicket: SupportTicket = {
                id: `TKT-${1001 + tickets.length}`,
                ...data,
                status: 'OPEN',
                createdAt: new Date().toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                }),
              };
              setTickets((prev) => [newTicket, ...prev]);
              setTicketModalOpen(false);
              onToast(`Ticket ${newTicket.id} submitted — we'll get back to you within 24 hours`);
            }}
          />
        ) : null}
      </AnimatePresence>

      {/* Connect on WhatsApp Modal */}
      <AnimatePresence>
        {whatsappOpen ? (
          <ModalDialog
            title="Connect on WhatsApp"
            submit="Request WhatsApp Callback"
            fields={[
              {
                name: 'phone',
                label: 'Your WhatsApp number',
                type: 'text',
                value: '',
                placeholder: '+91 98765 43210',
              },
              {
                name: 'email',
                label: 'Work email',
                type: 'text',
                value: userEmail,
              },
              {
                name: 'topic',
                label: 'How can we help?',
                type: 'textarea',
                value: '',
                placeholder: 'Briefly describe what you need help with...',
              },
            ]}
            onClose={() => setWhatsappOpen(false)}
            onSubmit={(vals) => {
              setWhatsappOpen(false);
              onToast(`WhatsApp support session queued for ${vals.phone.trim() || userEmail}`);
            }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
