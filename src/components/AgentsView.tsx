import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Bot, Plug } from 'lucide-react';
import { OPEN_SOURCE_AGENTS } from '../data/workspaceData';
import {
  CARD_VARIANTS,
  Card,
  EASE_OUT,
  HeroFacetPattern,
  HighlightText,
  Seg,
  ViewHead,
} from './Primitives';

type AgentsTab = 'agents' | 'third-party';

const AGENT_TABS: { id: AgentsTab; label: string }[] = [
  { id: 'agents', label: 'Agents' },
  { id: 'third-party', label: 'Third-Party Connector' },
];

export function AgentsView({
  q,
  onConnectTenant,
  onOpenSource,
}: {
  q: string;
  onConnectTenant: (agentTitle?: string) => void;
  onOpenSource?: (agentTitle: string) => void;
}) {
  const [tab, setTab] = useState<AgentsTab>('agents');

  const visibleAgents = q
    ? OPEN_SOURCE_AGENTS.filter((a) => `${a.title} ${a.body}`.toLowerCase().includes(q))
    : OPEN_SOURCE_AGENTS;

  return (
    <>
      <ViewHead
        id="fy-h-agents"
        title="Agents"
        sub="These agents are available in open source for you to deploy, or you can contact us to connect it to your tenant."
      />

      <div className="grid gap-4">
        {/* Hero Card */}
        <motion.section
          variants={CARD_VARIANTS}
          className="fy-hero relative overflow-hidden rounded-[22px] p-6 sm:p-7"
        >
          <HeroFacetPattern />
          <div className="relative z-[1] flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--fy-200)]">
                <Bot className="h-5 w-5" strokeWidth={2} />
                <span>Open Source Agents · Tenant Connectivity</span>
              </div>
              <h2 className="mt-2.5 text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[32px]">
                Deploy open source or connect to your tenant
              </h2>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-white/85">
                These agents are available in open source for you to deploy, or you can contact us
                to connect it to your tenant.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onConnectTenant()}
              className="group fy-focus inline-flex h-[46px] flex-none items-center justify-center gap-2 self-start whitespace-nowrap rounded-full bg-[#f1f8f3] px-6 text-[15px] font-semibold text-[var(--fy-950)] transition-colors duration-150 hover:bg-[var(--fy-400)] lg:self-center"
            >
              Contact us to connect
              <ArrowUpRight
                className="h-[18px] w-[18px] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
              />
            </motion.button>
          </div>
        </motion.section>

        {/* Tab Switcher + Content */}
        <Card label="Agents and Connectors">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
              {tab === 'agents' ? 'Agents' : 'Third-Party Connector'}
            </h2>
            <Seg
              id="agents-view-seg"
              label="Switch between Agents and Third-Party Connector"
              options={AGENT_TABS}
              value={tab}
              onChange={(next) => setTab(next as AgentsTab)}
            />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              {tab === 'agents' ? (
                <>
                  <div className="mt-5 grid gap-3.5 md:grid-cols-2 xl:grid-cols-4">
                    {visibleAgents.map((agent) => (
                      <article
                        key={agent.id}
                        className="fy-card-hover flex flex-col justify-between rounded-[16px] border border-[#d8ddd9] bg-card p-5 dark:border-[#2a362e]"
                      >
                        <div>
                          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                              aria-hidden="true"
                            />
                            {agent.source}
                          </p>
                          <h3 className="mt-1.5 text-[17px] font-semibold tracking-[-0.015em]">
                            <HighlightText text={agent.title} q={q} />
                          </h3>
                          <p className="mt-1.5 text-[14px] leading-[1.55] text-muted-foreground">
                            <HighlightText text={agent.body} q={q} />
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                          <button
                            type="button"
                            onClick={() => onConnectTenant(agent.title)}
                            className="fy-focus inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--fy-text)] transition-colors hover:underline"
                          >
                            Request Access
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenSource?.(agent.title)}
                            className="fy-focus inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--fy-text)] transition-colors hover:underline"
                          >
                            Open Source
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>

                  {visibleAgents.length === 0 ? (
                    <p className="mt-4 text-[14px] text-muted-foreground">
                      No agents match your search.
                    </p>
                  ) : null}
                </>
              ) : (
                <div className="mt-5 flex min-h-[260px] flex-col items-center justify-center rounded-[16px] border border-dashed border-[#d8ddd9] bg-muted/40 px-5 py-10 text-center dark:border-[#2a362e]">
                  <Plug className="h-6 w-6 text-muted-foreground" strokeWidth={1.75} />
                  <h3 className="mt-2.5 text-[17px] font-semibold text-foreground">
                    Third-Party Connector
                  </h3>
                  <p className="mt-1 text-[13.5px] text-muted-foreground">
                    This section is empty for now.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </Card>
      </div>
    </>
  );
}
