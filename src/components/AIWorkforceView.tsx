import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Bot, ChevronDown, Cpu } from 'lucide-react';
import {
  AI_WORKERS,
  AI_WORKFORCE_FAQS,
  AI_WORKFORCE_PRINCIPLES,
  AI_WORKFORCE_USE_CASES,
  type ViewId,
} from '../data/workspaceData';
import {
  CARD_VARIANTS,
  Card,
  EASE_OUT,
  HeroFacetPattern,
  HighlightText,
  ViewHead,
} from './Primitives';

export function AIWorkforceView({
  q,
  onJoinWaitlist,
  onGo,
}: {
  q: string;
  onJoinWaitlist: (workerTitle?: string) => void;
  onGo: (v: ViewId) => void;
}) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  const visibleWorkers = q
    ? AI_WORKERS.filter((w) =>
        `${w.title} ${w.functionArea} ${w.body}`.toLowerCase().includes(q),
      )
    : AI_WORKERS;

  const visibleUseCases = q
    ? AI_WORKFORCE_USE_CASES.filter((u) =>
        `${u.title} ${u.workers} ${u.body}`.toLowerCase().includes(q),
      )
    : AI_WORKFORCE_USE_CASES;

  return (
    <>
      <ViewHead
        id="fy-h-ai-workforce"
        title="AI Workforce"
        sub="Enterprise-grade AI workers for sales, support, operations, and leadership functions. Powered by MIRA — model selection and routing is handled automatically, so your team focuses on outcomes, not LLM configuration."
      />

      <div className="grid gap-4">
        {/* Waiting List Provisioning Hero */}
        <motion.section
          variants={CARD_VARIANTS}
          className="fy-hero relative overflow-hidden rounded-[22px] p-6 sm:p-7"
        >
          <HeroFacetPattern />
          <div className="relative z-[1] flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#cdeedb]">
                <Bot className="h-5 w-5" strokeWidth={2} />
                <span>Request-Based Provisioning · Tenant-Configured</span>
              </div>
              <h2 className="mt-2.5 text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[32px]">
                Scoped and deployed for your tenant
              </h2>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-white/85">
                AI Workforce is provisioned on a request basis — each worker is configured and
                deployed for your tenant rather than self-served. Join the waiting list below and
                our team will scope it to your workflows.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onJoinWaitlist()}
              className="group fy-focus inline-flex h-[46px] flex-none items-center justify-center gap-2 self-start whitespace-nowrap rounded-full bg-[#f1f8f3] px-6 text-[15px] font-semibold text-[var(--fy-950)] transition-colors duration-150 hover:bg-[var(--fy-400)] lg:self-center"
            >
              Join Waiting List
              <ArrowUpRight
                className="h-[18px] w-[18px] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
              />
            </motion.button>
          </div>
        </motion.section>

        {/* AI WORKERS */}
        <Card label="AI Workers">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">AI Workers</h2>
            <span className="text-[13.5px] text-muted-foreground">
              8 specialised enterprise workers across revenue, operations, and leadership
            </span>
          </div>

          <div className="mt-4 grid gap-3.5 md:grid-cols-2 xl:grid-cols-4">
            {visibleWorkers.map((worker) => (
              <article
                key={worker.id}
                className="fy-card-hover flex flex-col justify-between rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e]"
              >
                <div>
                  <p className="text-xs font-semibold text-[var(--fy-text)]">
                    <HighlightText text={worker.functionArea} q={q} />
                  </p>
                  <h3 className="mt-1.5 text-[16.5px] font-semibold tracking-[-0.015em]">
                    <HighlightText text={worker.title} q={q} />
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted-foreground">
                    <HighlightText text={worker.body} q={q} />
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--border)] pt-3">
                  <button
                    type="button"
                    onClick={() => onJoinWaitlist(worker.title)}
                    className="fy-focus inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--fy-text)] transition-colors hover:underline"
                  >
                    Request worker
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {visibleWorkers.length === 0 ? (
            <p className="mt-4 text-[14px] text-muted-foreground">
              No AI workers match your search.
            </p>
          ) : null}
        </Card>

        {/* Powered by MIRA — Bring Your Own Model */}
        <Card label="Powered by MIRA — Bring Your Own Model">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-4xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--fy-text)]">
                <Cpu className="h-4 w-4" strokeWidth={2} />
                <span>Model Inference &amp; Routing API</span>
              </div>
              <h2 className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em]">
                Powered by MIRA — Bring Your Own Model
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-muted-foreground">
                AI Workforce workers are powered by MIRA (Model Inference &amp; Routing API) —
                THQ&apos;s inference engine. Rather than configuring LLM providers yourself, you
                select the model or model family you want through MIRA, and the platform handles
                routing, complexity scoring, cost optimisation, and frontier escalation
                automatically. India-hosted open-weight models (Llama, Qwen, Mistral) are the
                default; frontier models (Claude, GPT-4o) are used only when the task demands it —
                typically under 10% of traffic.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onGo('inference')}
              className="fy-ghost fy-focus inline-flex h-10 flex-none items-center gap-2 self-start whitespace-nowrap rounded-full px-4 text-sm font-medium lg:self-center"
            >
              Explore MIRA
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          <div className="mt-5 grid gap-3.5 md:grid-cols-2">
            <div className="fy-card-hover rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e]">
              <p className="text-xs font-semibold text-[var(--fy-text)]">Default · 90%+ Traffic</p>
              <h3 className="mt-1 text-[16px] font-semibold">India-Hosted Open-Weight Models</h3>
              <p className="mt-1 text-[13.5px] leading-[1.55] text-muted-foreground">
                Llama, Qwen, and Mistral run on India-hosted sovereign GPUs with complexity-based
                tier routing and INR-native metering.
              </p>
            </div>
            <div className="fy-card-hover rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e]">
              <p className="text-xs font-semibold text-[var(--fy-text)]">
                Escalation · &lt;10% Traffic
              </p>
              <h3 className="mt-1 text-[16px] font-semibold">Selective Frontier Escalation</h3>
              <p className="mt-1 text-[13.5px] leading-[1.55] text-muted-foreground">
                Claude and GPT-4o are invoked automatically only when task complexity or quality
                validation requires frontier reasoning.
              </p>
            </div>
          </div>
        </Card>

        {/* DESIGN PRINCIPLES */}
        <Card label="Design Principles">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Design Principles</h2>
            <span className="text-[13.5px] text-muted-foreground">
              Built on Ritvam governance, Sutra context, and MIRA routing
            </span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {AI_WORKFORCE_PRINCIPLES.map((p, idx) => (
              <article
                key={p.id}
                className="fy-card-hover rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e] sm:p-5"
              >
                <p className="font-mono text-xs font-semibold text-[var(--fy-text)]">0{idx + 1}</p>
                <h3 className="mt-1 text-[16.5px] font-semibold tracking-[-0.015em]">
                  <HighlightText text={p.title} q={q} />
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-muted-foreground">
                  <HighlightText text={p.body} q={q} />
                </p>
              </article>
            ))}
          </div>
        </Card>

        {/* ORGANISATIONAL USE CASES */}
        <Card label="Organisational Use Cases">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
              Organisational Use Cases
            </h2>
            <span className="text-[13.5px] text-muted-foreground">
              End-to-end operational workflows with human supervision
            </span>
          </div>

          <div className="mt-4 grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
            {visibleUseCases.map((uc) => (
              <article
                key={uc.id}
                className="fy-card-hover flex flex-col justify-between rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e]"
              >
                <div>
                  <p className="text-xs font-semibold text-[var(--fy-text)]">
                    <HighlightText text={uc.workers} q={q} />
                  </p>
                  <h3 className="mt-1.5 text-[16px] font-semibold tracking-[-0.015em]">
                    <HighlightText text={uc.title} q={q} />
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted-foreground">
                    <HighlightText text={uc.body} q={q} />
                  </p>
                </div>
              </article>
            ))}
          </div>

          {visibleUseCases.length === 0 ? (
            <p className="mt-4 text-[14px] text-muted-foreground">
              No organisational use cases match your search.
            </p>
          ) : null}
        </Card>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <Card label="AI Workforce Frequently Asked Questions">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 divide-y divide-[var(--border)]">
            {AI_WORKFORCE_FAQS.map((item, idx) => {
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
