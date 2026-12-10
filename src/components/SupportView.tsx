import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { MessageCircle, Plus, Ticket } from 'lucide-react';
import { Card, HighlightText, ModalDialog, ViewHead } from './Primitives';

interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  description: string;
  status: 'OPEN' | 'RESOLVED';
  createdAt: string;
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
        `${t.id} ${t.subject} ${t.category} ${t.priority} ${t.description}`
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
              <table className="w-full min-w-[620px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#d8ddd9] bg-muted/50 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted-foreground dark:border-[#2a362e]">
                    <th className="px-4 py-3">Ticket</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Priority</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Created</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d8ddd9] text-[14px] dark:divide-[#2a362e]">
                  {visibleTickets.map((ticket) => {
                    const priorityCls =
                      ticket.priority === 'Urgent' || ticket.priority === 'High'
                        ? 'border-[var(--fy-rose)]/35 bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]'
                        : ticket.priority === 'Medium'
                          ? 'border-[var(--fy-amber)]/35 bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]'
                          : 'border-[var(--border)] bg-muted/60 text-muted-foreground';

                    return (
                      <tr key={ticket.id} className="transition-colors hover:bg-muted/30">
                        <td className="px-4 py-3.5">
                          <p className="font-semibold text-foreground">
                            <span className="mr-2 font-mono text-xs text-muted-foreground">
                              {ticket.id}
                            </span>
                            <HighlightText text={ticket.subject} q={q} />
                          </p>
                          {ticket.description ? (
                            <p className="mt-0.5 line-clamp-1 text-[13px] text-muted-foreground">
                              <HighlightText text={ticket.description} q={q} />
                            </p>
                          ) : null}
                        </td>
                        <td className="px-4 py-3.5 text-muted-foreground">
                          <HighlightText text={ticket.category} q={q} />
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] ${priorityCls}`}
                          >
                            {ticket.priority}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="inline-flex items-center rounded-full border border-[var(--fy-mark)]/35 bg-[var(--fy-soft)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--fy-mark)]">
                            {ticket.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-muted-foreground">{ticket.createdAt}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Create New Ticket Modal */}
      <AnimatePresence>
        {ticketModalOpen ? (
          <ModalDialog
            title="Create New Ticket"
            submit="Submit Ticket"
            fields={[
              {
                name: 'subject',
                label: 'Subject',
                type: 'text',
                value: '',
                placeholder: 'Brief summary of your request or issue',
              },
              {
                name: 'category',
                label: 'Category',
                type: 'select',
                value: 'Technical Issue',
                options: [
                  'Technical Issue',
                  'Connector Access',
                  'Governance Policy',
                  'Billing & Credits',
                ],
              },
              {
                name: 'priority',
                label: 'Priority',
                type: 'select',
                value: 'Medium',
                options: ['Low', 'Medium', 'High', 'Urgent'],
              },
              {
                name: 'description',
                label: 'Description',
                type: 'textarea',
                value: '',
                placeholder: 'Share steps, tenant ID, or context for our support team...',
              },
            ]}
            onClose={() => setTicketModalOpen(false)}
            onSubmit={(vals) => {
              const subject = vals.subject.trim();
              if (!subject) {
                onToast('Enter a ticket subject');
                return;
              }
              const newTicket: SupportTicket = {
                id: `TKT-${1001 + tickets.length}`,
                subject,
                category: vals.category || 'Technical Issue',
                priority: (vals.priority as SupportTicket['priority']) || 'Medium',
                description: vals.description.trim(),
                status: 'OPEN',
                createdAt: 'Dec 9, 2026',
              };
              setTickets((prev) => [newTicket, ...prev]);
              setTicketModalOpen(false);
              onToast(`Ticket ${newTicket.id} created`);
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
