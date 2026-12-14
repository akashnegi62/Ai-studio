import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, ShieldCheck, X } from 'lucide-react';
import {
  RITVAM_CONTROLS,
  RITVAM_FAQS,
  RITVAM_PRINCIPLES,
  type ViewId,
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

const CONTROL_CATEGORIES = [
  { id: 'all', label: 'All Controls' },
  { id: 'Access', label: 'Access' },
  { id: 'Guardrails', label: 'Guardrails' },
  { id: 'Execution', label: 'Execution' },
  { id: 'Approvals', label: 'Approvals' },
  { id: 'Compliance', label: 'Compliance' },
];

export function GovernanceView({
  q,
  onOpenPolicyDialog: _onOpenPolicyDialog,
  onToast,
  onGo: _onGo,
}: {
  q: string;
  onOpenPolicyDialog: () => void;
  onToast: (msg: string) => void;
  onGo: (v: ViewId) => void;
}) {
  const [category, setCategory] = useState('all');
  const [enforcedMap, setEnforcedMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(RITVAM_CONTROLS.map((c) => [c.id, true])),
  );
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const controlsSectionRef = useRef<HTMLDivElement>(null);
  const launchHeadingId = useId();
  const launchBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!launchModalOpen) return;
    launchBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLaunchModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [launchModalOpen]);

  const visibleControls = RITVAM_CONTROLS.filter((c) => {
    const matchesCategory = category === 'all' || c.category === category;
    const matchesSearch =
      !q || `${c.title} ${c.body} ${c.category}`.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const handleConfirmLaunch = () => {
    setLaunchModalOpen(false);
    controlsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    onToast('Ritvam governance plane launched');
  };

  return (
    <>
      <ViewHead
        id="fy-h-governance"
        title="Governance"
        sub="Ritvam is the governance plane for Ritvam.ai — the layer that controls, audits, and enforces policy across every AI agent, model call, and data access in your enterprise."
      />

      <div className="grid gap-4">
        {/* Ritvam Hero Card */}
        <motion.section
          variants={CARD_VARIANTS}
          className="fy-hero relative overflow-hidden rounded-[22px] p-6 sm:p-7"
        >
          <HeroFacetPattern />
          <div className="relative z-[1] flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--fy-200)]">
                <ShieldCheck className="h-5 w-5" strokeWidth={2} />
                <span>Ritvam.ai Governance Plane</span>
              </div>
              <h2 className="mt-2.5 text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[32px]">
                Ritvam
              </h2>
              <p className="mt-2 text-[15.5px] leading-[1.55] text-white/85">
                AI decision &amp; governance layer — correlates signals across revenue, finance, and
                execution.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setLaunchModalOpen(true)}
              className="group fy-focus inline-flex h-[46px] flex-none items-center justify-center gap-2 self-start whitespace-nowrap rounded-full bg-[#f1f8f3] px-6 text-[15px] font-semibold text-[var(--fy-950)] transition-colors duration-150 hover:bg-[var(--fy-400)] lg:self-center"
            >
              Launch Ritvam
              <ArrowUpRight
                className="h-[18px] w-[18px] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
              />
            </motion.button>
          </div>
        </motion.section>

        {/* Design Principles */}
        <Card label="Design Principles">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Design Principles</h2>
            <span className="text-[13px] text-muted-foreground">
              Four invariants governing every agent and model call
            </span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {RITVAM_PRINCIPLES.map((p, idx) => (
              <div
                key={p.id}
                className="fy-card-hover rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e] sm:p-5"
              >
                <p className="text-xs font-semibold text-[var(--fy-text)]">0{idx + 1}</p>
                <h3 className="mt-1 text-[16.5px] font-semibold tracking-[-0.015em]">
                  <HighlightText text={p.title} q={q} />
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-muted-foreground">
                  <HighlightText text={p.body} q={q} />
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* What Ritvam Controls */}
        <Card label="What Ritvam Controls">
          <div ref={controlsSectionRef} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em]">What Ritvam Controls</h2>
              <p className="mt-0.5 text-[13.5px] text-muted-foreground">
                Policy enforcement across model routing, prompts, data adapters, and human
                approvals.
              </p>
            </div>
            <Seg
              id="ritvam-cat"
              label="Filter governance controls"
              options={CONTROL_CATEGORIES}
              value={category}
              onChange={setCategory}
            />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              <div className="mt-5 grid gap-3.5 md:grid-cols-2 xl:grid-cols-4">
                {visibleControls.map((ctrl) => {
                  const enabled = enforcedMap[ctrl.id];
                  return (
                    <article
                      key={ctrl.id}
                      className="fy-card-hover flex flex-col justify-between rounded-[16px] border border-[#d8ddd9] bg-card p-4 dark:border-[#2a362e]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                          <span>{ctrl.category}</span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={enabled}
                            aria-label={`Toggle ${ctrl.title}`}
                            onClick={() => {
                              setEnforcedMap((prev) => ({ ...prev, [ctrl.id]: !enabled }));
                              onToast(`${ctrl.title} ${enabled ? 'set to audit-only' : 'enforced'}`);
                            }}
                            className={`fy-focus rounded-md px-2 py-0.5 text-[11px] font-medium transition-[background-color,color,transform] duration-150 active:scale-95 ${
                              enabled
                                ? 'bg-[var(--fy-soft)] text-[var(--fy-text)]'
                                : 'bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]'
                            }`}
                          >
                            {enabled ? 'Enforced' : 'Audit only'}
                          </button>
                        </div>
                        <h3 className="mt-2.5 text-[16px] font-semibold tracking-[-0.015em]">
                          <HighlightText text={ctrl.title} q={q} />
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted-foreground">
                          <HighlightText text={ctrl.body} q={q} />
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {visibleControls.length === 0 ? (
                <p className="mt-4 text-[14px] text-muted-foreground">
                  No governance controls match your filter.
                </p>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </Card>

        {/* Frequently Asked Questions */}
        <Card label="Frequently Asked Questions">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 divide-y divide-[var(--border)]">
            {RITVAM_FAQS.map((item, idx) => {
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

      {/* Launch Ritvam Modal */}
      <AnimatePresence>
        {launchModalOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={launchHeadingId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLaunchModalOpen(false);
            }}
            className="fixed inset-0 z-50 grid place-items-center bg-[rgb(13_20_15/0.45)] p-4 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="w-full max-w-[420px] rounded-[22px] border border-[#d8ddd9] bg-[var(--card)] p-6 text-[var(--card-foreground)] shadow-[var(--fy-pop)] dark:border-[#2a362e]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-10 w-10 flex-none place-items-center rounded-[12px] bg-[var(--fy-soft)] text-[var(--fy-mark)]">
                    <ShieldCheck className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <div>
                    <h2 id={launchHeadingId} className="text-[20px] font-semibold tracking-[-0.02em]">
                      Launch Ritvam
                    </h2>
                    <p className="mt-1 text-[13.5px] text-muted-foreground">
                      Opening Ritvam won&apos;t consume any credits.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLaunchModalOpen(false)}
                  aria-label="Close dialog"
                  className="fy-focus grid h-9 w-9 flex-none place-items-center rounded-full text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleConfirmLaunch();
                }}
                className="mt-5 grid gap-5"
              >
                <div className="rounded-[16px] border border-[#d8ddd9] bg-muted/40 px-4 py-1 dark:border-[#2a362e]">
                  <div className="flex items-center justify-between py-3 text-[14px]">
                    <span className="text-muted-foreground">Cost</span>
                    <span className="inline-flex items-center rounded-full bg-[var(--fy-soft)] px-2.5 py-0.5 text-[12.5px] font-semibold text-[var(--fy-text)]">
                      Free
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#d8ddd9] py-3 text-[14px] dark:border-[#2a362e]">
                    <span className="text-muted-foreground">Your balance</span>
                    <span className="font-semibold tabular-nums text-foreground">90</span>
                  </div>
                </div>

                <div className="flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLaunchModalOpen(false)}
                    className="fy-ghost fy-focus h-11 rounded-full px-5 text-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    ref={launchBtnRef}
                    type="submit"
                    className="fy-primary fy-focus inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium"
                  >
                    Launch Ritvam
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
