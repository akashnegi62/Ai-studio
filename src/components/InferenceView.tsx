import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Copy, Cpu, Terminal } from 'lucide-react';
import {
  MIRA_CAPABILITIES,
  MIRA_EMBEDDING_MODELS,
  MIRA_FAQS,
  MIRA_LIFECYCLE_STEPS,
  MIRA_TEXT_MODELS,
  MIRA_TIERS,
} from '../data/workspaceData';
import {
  CARD_VARIANTS,
  Card,
  EASE_OUT,
  HeroFacetPattern,
  HighlightText,
  Seg,
  ViewHead,
} from './Primitives';

const MODALITY_TABS = [
  { id: 'text', label: 'Text & Chat (10)' },
  { id: 'embeddings', label: 'Embeddings (2)' },
  { id: 'vision', label: 'Vision · Coming soon' },
  { id: 'audio', label: 'Audio · Coming soon' },
];

export function InferenceView({
  q,
  onToast,
}: {
  q: string;
  onToast: (msg: string) => void;
}) {
  const [modality, setModality] = useState('text');
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback ignored cleanly in restricted environments
    }
    setCopiedId(id);
    onToast(`${label} copied to clipboard`);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
  };

  const activeModels =
    modality === 'text'
      ? MIRA_TEXT_MODELS
      : modality === 'embeddings'
        ? MIRA_EMBEDDING_MODELS
        : [];

  const filteredModels = q
    ? activeModels.filter((m) =>
        `${m.name} ${m.id} ${m.tier} ${m.params}`.toLowerCase().includes(q),
      )
    : activeModels;

  const migrationAfter = `OPENAI_BASE_URL=https://mira.thq.digital/v1\nOPENAI_API_KEY=mira_sk_...`;

  return (
    <>
      <ViewHead
        id="fy-h-inference"
        title="Inference — MIRA"
        sub="MIRA (Model Inference & Routing API) is THQ.Digital's sovereign inference platform. OpenAI-compatible endpoints, 5-tier complexity-based routing, India-hosted GPU infrastructure, and INR-native billing — all integrated with your THQ account."
      />

      <div className="grid gap-4">
        {/* MIRA Hero Card */}
        <motion.section
          variants={CARD_VARIANTS}
          className="fy-hero relative overflow-hidden rounded-[22px] p-6 sm:p-7"
        >
          <HeroFacetPattern />
          <div className="relative z-[1] flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#cdeedb]">
                <Cpu className="h-5 w-5" strokeWidth={2} />
                <span>Sovereign Inference · India-Hosted GPUs · INR Billing</span>
              </div>
              <h2 className="mt-2.5 text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[32px]">
                MIRA — Model Inference &amp; Routing API
              </h2>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-white/85">
                OpenAI-compatible endpoint serving open-weight LLMs across 5 parameter-based tiers
                with deterministic Simple API and complexity-scored Smart API modes.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                handleCopy('https://mira.thq.digital/v1', 'base-url', 'MIRA Base URL')
              }
              className="fy-focus inline-flex h-[46px] flex-none items-center justify-center gap-2 self-start whitespace-nowrap rounded-full bg-[#f1f8f3] px-5 font-mono text-[13.5px] font-semibold text-[var(--fy-950)] transition-colors duration-150 hover:bg-[var(--fy-400)] lg:self-center"
            >
              {copiedId === 'base-url' ? (
                <Check className="h-4 w-4" strokeWidth={2.4} />
              ) : (
                <Copy className="h-4 w-4" strokeWidth={2} />
              )}
              mira.thq.digital/v1
            </motion.button>
          </div>
        </motion.section>

        {/* What is MIRA? */}
        <Card label="What is MIRA?">
          <div className="max-w-4xl">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">What is MIRA?</h2>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-muted-foreground">
              MIRA is THQ.Digital&apos;s sovereign inference platform — an OpenAI-compatible API
              serving open-weight LLMs across 5 parameter-based tiers, from India-hosted GPU
              infrastructure, billed in INR. MIRA operates in two modes depending on how much
              control you want over model selection.
            </p>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <article className="fy-card-hover flex flex-col justify-between rounded-[16px] border border-[#d8ddd9] bg-card p-5 dark:border-[#2a362e]">
              <div>
                <p className="text-xs font-semibold text-[var(--fy-text)]">Simple API</p>
                <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.015em]">
                  Pick your model directly
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground">
                  You specify exactly which model to use — Llama 3.3-70B, Qwen 2.5-7B, Mistral 7B,
                  or any other in the catalogue. MIRA sends your request to that model and returns
                  the response. No routing, no automatic escalation — full determinism.
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--border)] pt-3 text-[13px] font-medium text-foreground">
                Best for:{' '}
                <span className="font-normal text-muted-foreground">
                  known workloads, model evaluation, latency-sensitive applications.
                </span>
              </p>
            </article>

            <article className="fy-card-hover flex flex-col justify-between rounded-[16px] border border-[#d8ddd9] bg-card p-5 dark:border-[#2a362e]">
              <div>
                <p className="text-xs font-semibold text-[var(--fy-text)]">Smart API</p>
                <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.015em]">
                  Let routing find the best model
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground">
                  MIRA&apos;s complexity classifier scores each request (0.0–1.0) and routes it to
                  the smallest model tier capable of handling it — escalating across tiers only when
                  needed. Tier 1–3 models handle the majority of traffic.
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--border)] pt-3 text-[13px] font-medium text-foreground">
                Best for:{' '}
                <span className="font-normal text-muted-foreground">
                  mixed workloads, cost optimisation at scale, production applications.
                </span>
              </p>
            </article>
          </div>
        </Card>

        {/* MIRA MODEL TIERS */}
        <Card label="MIRA Model Tiers">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">MIRA Model Tiers</h2>
            <span className="text-[13.5px] text-muted-foreground">
              Tiers are based on model parameter count. Smart API routes automatically; Simple API
              lets you target any tier directly.
            </span>
          </div>

          <div className="mt-4 grid gap-3.5 md:grid-cols-2 xl:grid-cols-5">
            {MIRA_TIERS.map((t) => (
              <article
                key={t.tier}
                className="fy-card-hover flex flex-col justify-between rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--fy-text)]">{t.tier}</span>
                    <span className="font-mono text-muted-foreground">{t.scoreRange}</span>
                  </div>
                  <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.02em]">{t.params}</h3>
                  <p className="mt-1.5 text-[13px] font-medium text-foreground">
                    <HighlightText text={t.examples} q={q} />
                  </p>
                </div>
                <p className="mt-3 border-t border-[var(--border)] pt-2.5 text-[12.5px] leading-[1.45] text-muted-foreground">
                  {t.workload}
                </p>
              </article>
            ))}
          </div>
        </Card>

        {/* MODEL CATALOGUE BY MODALITY */}
        <Card label="Model Catalogue by Modality">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
                Model Catalogue by Modality
              </h2>
              <p className="mt-0.5 text-[13.5px] text-muted-foreground">
                Select a modality to browse the top 10 models available through MIRA. Coming soon
                modalities are listed for reference.
              </p>
            </div>
            <Seg
              id="mira-modality"
              label="Select model modality"
              options={MODALITY_TABS}
              value={modality}
              onChange={setModality}
            />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={modality}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              {modality === 'vision' || modality === 'audio' ? (
                <div className="mt-5 rounded-[16px] border border-dashed border-[#d8ddd9] bg-muted/40 px-5 py-10 text-center dark:border-[#2a362e]">
                  <p className="text-xs font-semibold text-[var(--fy-text)]">Coming soon</p>
                  <h3 className="mt-1 text-[17px] font-semibold">
                    {modality === 'vision' ? 'Vision Models' : 'Audio & Speech Models'}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-muted-foreground">
                    {modality === 'vision'
                      ? 'Multimodal vision-language models on India-hosted GPUs are scheduled for upcoming release.'
                      : 'Speech-to-text and audio inference endpoints are scheduled for upcoming release.'}
                  </p>
                </div>
              ) : (
                <div className="mt-5 overflow-x-auto rounded-[16px] border border-[#d8ddd9] dark:border-[#2a362e]">
                  <table className="w-full min-w-[620px] border-collapse text-left text-[13.5px]">
                    <thead>
                      <tr className="border-b border-[var(--border)] bg-muted/50 text-xs font-semibold text-muted-foreground">
                        <th className="px-4 py-3">#</th>
                        <th className="px-4 py-3">Model</th>
                        <th className="px-4 py-3">Model ID</th>
                        <th className="px-4 py-3">Tier</th>
                        <th className="px-4 py-3 text-right">Parameters</th>
                        <th className="px-4 py-3 text-right">Context</th>
                        <th className="px-4 py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)] bg-card">
                      {filteredModels.map((m) => (
                        <tr
                          key={m.id}
                          className="transition-colors duration-150 hover:bg-muted/50"
                        >
                          <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                            {String(m.rank).padStart(2, '0')}
                          </td>
                          <td className="px-4 py-3 font-semibold text-foreground">
                            <HighlightText text={m.name} q={q} />
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                            <HighlightText text={m.id} q={q} />
                          </td>
                          <td className="px-4 py-3 font-medium text-[var(--fy-text)]">{m.tier}</td>
                          <td className="px-4 py-3 text-right font-mono">{m.params}</td>
                          <td className="px-4 py-3 text-right font-mono text-muted-foreground">
                            {m.context}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => handleCopy(m.id, m.id, m.name)}
                              className="fy-focus inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-[var(--fy-text)] transition-colors hover:bg-[var(--fy-soft)]"
                            >
                              {copiedId === m.id ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Copy ID
                                </>
                              )}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredModels.length === 0 ? (
                    <p className="p-4 text-center text-[13.5px] text-muted-foreground">
                      No models match your search.
                    </p>
                  ) : null}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </Card>

        {/* CORE CAPABILITIES */}
        <Card label="Core Capabilities">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Core Capabilities</h2>
          <div className="mt-4 grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
            {MIRA_CAPABILITIES.map((cap, idx) => (
              <article
                key={cap.id}
                className="fy-card-hover rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e]"
              >
                <p className="text-xs font-semibold text-[var(--fy-text)]">0{idx + 1}</p>
                <h3 className="mt-1 text-[16px] font-semibold tracking-[-0.015em]">
                  <HighlightText text={cap.title} q={q} />
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted-foreground">
                  <HighlightText text={cap.body} q={q} />
                </p>
              </article>
            ))}
          </div>
        </Card>

        {/* HOW MIRA WORKS — REQUEST LIFECYCLE */}
        <Card label="How MIRA Works — Request Lifecycle">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
            How MIRA Works — Request Lifecycle
          </h2>
          <div className="mt-4 grid gap-3.5 md:grid-cols-2 xl:grid-cols-5">
            {MIRA_LIFECYCLE_STEPS.map((item) => (
              <article
                key={item.step}
                className="fy-card-hover rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e]"
              >
                <p className="font-mono text-xs font-semibold text-[var(--fy-text)]">
                  Step {item.step}
                </p>
                <h3 className="mt-1.5 text-[15.5px] font-semibold leading-[1.3] tracking-[-0.015em]">
                  <HighlightText text={item.title} q={q} />
                </h3>
                <p className="mt-2 text-[13px] leading-[1.55] text-muted-foreground">
                  <HighlightText text={item.body} q={q} />
                </p>
              </article>
            ))}
          </div>
        </Card>

        {/* Quick Migration from OpenAI */}
        <Card label="Quick Migration from OpenAI">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
                Quick Migration from OpenAI
              </h2>
              <p className="mt-0.5 text-[13.5px] text-muted-foreground">
                Change one environment variable. Your existing OpenAI SDK code works without any
                other modification.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(migrationAfter, 'env-after', 'MIRA .env configuration')}
              className="fy-ghost fy-focus inline-flex h-10 flex-none items-center gap-2 self-start whitespace-nowrap rounded-full px-4 text-sm font-medium"
            >
              {copiedId === 'env-after' ? (
                <Check className="h-4 w-4 text-[var(--fy-text)]" />
              ) : (
                <Terminal className="h-4 w-4" />
              )}
              {copiedId === 'env-after' ? 'Copied .env' : 'Copy MIRA .env'}
            </button>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-[16px] border border-[#d8ddd9] bg-muted/50 p-4 dark:border-[#2a362e]">
              <p className="text-xs font-semibold text-muted-foreground"># Before</p>
              <pre className="mt-2.5 overflow-x-auto font-mono text-[13px] leading-[1.7] text-muted-foreground">
                <code>{`OPENAI_BASE_URL=https://api.openai.com/v1\nOPENAI_API_KEY=sk-...`}</code>
              </pre>
            </div>

            <div className="rounded-[16px] border border-[var(--fy-400)] bg-[var(--fy-soft)]/50 p-4">
              <p className="text-xs font-semibold text-[var(--fy-text)]">
                # After — that&apos;s it
              </p>
              <pre className="mt-2.5 overflow-x-auto font-mono text-[13px] leading-[1.7] text-foreground">
                <code>{migrationAfter}</code>
              </pre>
            </div>
          </div>
        </Card>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <Card label="MIRA Frequently Asked Questions">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 divide-y divide-[var(--border)]">
            {MIRA_FAQS.map((item, idx) => {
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
