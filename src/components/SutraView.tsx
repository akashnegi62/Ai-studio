import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Activity, ArrowRight, ArrowUpRight, ChevronDown, Database, Layers, Network } from 'lucide-react';
import {
  SUTRA_BENEFITS,
  SUTRA_DATA_FLOWS,
  SUTRA_FAQS,
  SUTRA_INTEGRATIONS,
  SUTRA_PLANES,
} from '../data/workspaceData';
import {
  CARD_VARIANTS,
  Card,
  EASE_OUT,
  HeroFacetPattern,
  HighlightText,
  ViewHead,
} from './Primitives';

export function SutraView({
  q,
  headingId = 'fy-h-intelligence',
  onRequestAccess,
  onConnectIntegration,
}: {
  q: string;
  headingId?: string;
  onRequestAccess: () => void;
  onConnectIntegration: (title: string) => void;
}) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      <ViewHead
        id={headingId}
        title="Sutra"
        sub="The contextual foundation of Ritvam.ai. Sutra (Sanskrit: thread) connects your organisation's data sources into a unified substrate that every agent, AI worker, and the Ritvam governance plane reads from — so AI acts on real operational context, not generic model assumptions."
        actions={
          <button
            type="button"
            onClick={onRequestAccess}
            className="fy-primary fy-focus inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-[22px] text-[15px] font-medium"
          >
            Join Waiting List
            <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.2} />
          </button>
        }
      />

      <div className="grid gap-4">
        {/* Hero Callout */}
        <motion.section
          variants={CARD_VARIANTS}
          className="fy-hero relative overflow-hidden rounded-[22px] p-6 sm:p-7"
        >
          <HeroFacetPattern />
          <div className="relative z-[1] grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-medium text-[var(--fy-200)]">
                Ritvam governs. MIRA infers. Sutra connects.
              </p>
              <h2 className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[32px]">
                Sutra — Context &amp; Memory Layer
              </h2>
              <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.55] text-white/85">
                Sutra connects your CRM, ERP, documents, SOPs, and past interactions into a single
                governed context layer that every AI agent reads from. Early access is available for
                enterprise customers.
              </p>
            </div>

            <div className="rounded-[18px] border border-white/15 bg-white/[0.08] p-4 backdrop-blur-sm sm:p-5">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--fy-200)]">
                  Core Thesis
                </p>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/90">
                  Substrate-first
                </span>
              </div>

              <ul className="mt-3.5 grid gap-3">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-[9px] bg-white/15 text-[var(--fy-200)]">
                    <Database className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-white">
                      Context &amp; Memory Substrate
                    </p>
                    <p className="text-[12.5px] leading-[1.45] text-white/75">
                      Governed context API &amp; MCP server queried at reasoning time.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-[9px] bg-white/15 text-[var(--fy-200)]">
                    <Network className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-white">
                      Single Source of Truth
                    </p>
                    <p className="text-[12.5px] leading-[1.45] text-white/75">
                      Unified store shared across every agent, worker, and policy gate.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-[9px] bg-white/15 text-[var(--fy-200)]">
                    <Activity className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-white">
                      Downstream Telemetry
                    </p>
                    <p className="text-[12.5px] leading-[1.45] text-white/75">
                      Analytics, dashboards, and risk signals built atop the same store.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Three-Plane Architecture */}
        <Card label="Three-Plane Architecture">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
              Three-Plane Architecture
            </h2>
            <span className="text-[13.5px] text-muted-foreground">
              The same underlying data — tenant-isolated — serves all three planes.
            </span>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {SUTRA_PLANES.map((plane, idx) => (
              <article
                key={plane.id}
                className="fy-card-hover group rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e] sm:p-5"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--fy-text)]">
                  <span>Plane 0{idx + 1}</span>
                  <Layers
                    className="h-4 w-4 transition-transform duration-150 group-hover:scale-110"
                    strokeWidth={1.8}
                  />
                </div>
                <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.015em]">
                  <HighlightText text={plane.title} q={q} />
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted-foreground">
                  <HighlightText text={plane.body} q={q} />
                </p>
              </article>
            ))}
          </div>
        </Card>

        {/* Three Data Flows */}
        <Card label="Three Data Flows">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Three Data Flows</h2>
            <span className="text-[13.5px] text-muted-foreground">
              Separating internal event ingestion, federated live queries, and governed context
              serving.
            </span>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {SUTRA_DATA_FLOWS.map((flow) => (
              <article
                key={flow.id}
                className="fy-card-hover group rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e] sm:p-5"
              >
                <div className="flex items-center gap-2 text-[var(--fy-mark)]">
                  <Network
                    className="h-4 w-4 transition-transform duration-150 group-hover:scale-110"
                    strokeWidth={2}
                  />
                  <span className="text-xs font-semibold text-muted-foreground">Data Flow</span>
                </div>
                <h3 className="mt-2 text-[16.5px] font-semibold tracking-[-0.015em]">
                  <HighlightText text={flow.title} q={q} />
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted-foreground">
                  <HighlightText text={flow.body} q={q} />
                </p>
              </article>
            ))}
          </div>
        </Card>

        {/* What Sutra Does for Your Organisation */}
        <Card label="What Sutra Does for Your Organisation">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
            What Sutra Does for Your Organisation
          </h2>
          <div className="mt-4 grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
            {SUTRA_BENEFITS.map((b, idx) => (
              <article
                key={b.id}
                className="fy-card-hover rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e]"
              >
                <p className="text-xs font-semibold text-[var(--fy-text)]">0{idx + 1}</p>
                <h3 className="mt-1 text-[16px] font-semibold tracking-[-0.015em]">
                  <HighlightText text={b.title} q={q} />
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted-foreground">
                  <HighlightText text={b.body} q={q} />
                </p>
              </article>
            ))}
          </div>
        </Card>

        {/* Entity & Identity Model + Tenancy, Isolation & Deployment */}
        <div className="grid gap-4 lg:grid-cols-2">
          <Card
            label="Entity and Identity Model"
            className="!border-[#d8ddd9] dark:!border-[#2a362e]"
          >
            <h2 className="text-[19px] font-semibold tracking-[-0.02em]">
              Entity &amp; Identity Model
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted-foreground">
              Canonical schemas map core enterprise entities across apps and federated sources.
            </p>
          </Card>

          <Card
            label="Tenancy, Isolation and Deployment"
            className="!border-[#d8ddd9] dark:!border-[#2a362e]"
          >
            <h2 className="text-[19px] font-semibold tracking-[-0.02em]">
              Tenancy, Isolation &amp; Deployment
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted-foreground">
              Per-tenant isolated stores across SaaS, private VPC, hybrid, and on-prem deployments.
            </p>
          </Card>
        </div>

        {/* Integrations */}
        <Card label="Integrations">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="text-[22px] font-semibold tracking-[-0.025em]">Integrations</h2>
              <p className="mt-1.5 text-[14.5px] leading-[1.55] text-muted-foreground">
                Connect Ritvam.ai to the tools your team already uses — CRMs, communication
                platforms, workflow automation, and data sources, all routed through Sutra&apos;s
                context layer.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestAccess}
              className="fy-ghost fy-focus inline-flex h-10 flex-none items-center gap-2 self-start whitespace-nowrap rounded-full px-4 text-sm font-medium"
            >
              support@ritvam.ai
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="fy-swirl mt-5 rounded-[18px] p-5">
            <h3 className="text-[17px] font-semibold tracking-[-0.015em]">
              Native integrations, built in
            </h3>
            <p className="mt-1.5 max-w-4xl text-[14px] leading-[1.55] text-[#d5e8dc]">
              Ritvam.ai integrations are first-party — not marketplace plugins. Each connector is
              tested against the governance layer, credential-encrypted, and designed to work with
              your enterprise agents without custom code on your side. Early access is available for
              select integrations. Contact{' '}
              <span className="font-semibold text-white">support@ritvam.ai</span> to request
              priority access for a specific connector.
            </p>
          </div>

          <div className="mt-5 grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
            {SUTRA_INTEGRATIONS.map((conn) => (
              <article
                key={conn.id}
                className="fy-card-hover group flex flex-col justify-between rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className={`fy-pico fy-pico-${conn.pico} transition-transform duration-150 group-hover:scale-110`}
                    />
                    <button
                      type="button"
                      onClick={() => onConnectIntegration(conn.title)}
                      className="fy-focus rounded-full px-3 py-1 text-xs font-medium text-[var(--fy-text)] transition-[background-color,transform] duration-150 hover:bg-[var(--fy-soft)] active:scale-95"
                    >
                      Configure
                    </button>
                  </div>
                  <h3 className="mt-3 text-[16px] font-semibold tracking-[-0.015em]">
                    <HighlightText text={conn.title} q={q} />
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted-foreground">
                    <HighlightText text={conn.body} q={q} />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Card>

        {/* Frequently Asked Questions */}
        <Card label="Sutra Frequently Asked Questions">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 divide-y divide-[var(--border)]">
            {SUTRA_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-3.5 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="fy-focus -mx-2 flex w-[calc(100%+1rem)] items-center justify-between gap-4 rounded-xl px-2 py-1.5 text-left text-[15px] font-semibold text-foreground transition-colors duration-150 hover:bg-muted/70"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 flex-none text-muted-foreground transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: EASE_OUT }}
                        className="mt-2 max-w-3xl text-[14px] leading-[1.6] text-muted-foreground"
                      >
                        {item.a}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </>
  );
}
