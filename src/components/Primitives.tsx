import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { animate, AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X, type LucideIcon } from 'lucide-react';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const PAGE_VARIANTS = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
  exit: { opacity: 0, y: 12, transition: { duration: 0.2, ease: [0.4, 0, 1, 1] as const } },
};

export const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 28, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      opacity: { duration: 0.65, ease: EASE_OUT },
      scale: { duration: 0.65, ease: EASE_OUT },
      y: { duration: 0.42, ease: EASE_OUT },
    },
  },
};

export const SUBTLE_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

export const LIST_ITEM_VARIANTS = {
  hidden: { opacity: 0, x: 16 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: EASE_OUT, delay: 0.35 + i * 0.045 },
  }),
};

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="25" height="25" rx="8.5" />
      <path d="M16 23.5v-9" />
      <path d="M16 16c0-4.2 2.9-6.9 7-6.9 0 4.2-2.9 6.9-7 6.9Z" />
      <path d="M16 19c0-3.3-2.3-5.4-5.6-5.4 0 3.3 2.3 5.4 5.6 5.4Z" />
    </svg>
  );
}

export function Avatar({
  name,
  tint,
  size = 44,
  ring,
  textColor,
}: {
  name: string;
  tint: string;
  size?: number;
  ring?: string;
  textColor?: string;
}) {
  const isDarkTint = tint === '#000000' || tint === '#000' || tint.toLowerCase() === 'black';
  const resolvedColor = textColor ?? (isDarkTint ? '#ffffff' : 'rgb(19 26 21 / 0.78)');

  return (
    <span
      aria-hidden="true"
      className="grid flex-none place-items-center rounded-full font-semibold tracking-[0.02em]"
      style={{
        width: size,
        height: size,
        background: tint,
        color: resolvedColor,
        fontSize: Math.round(size * 0.31),
        boxShadow: ring ? `0 0 0 2px ${ring}` : undefined,
      }}
    >
      {initials(name)}
    </span>
  );
}

export function useCountUp(target: number, { duration = 1.2, delay = 0.3 } = {}) {
  const reduced = useReducedMotion();
  const [val, setVal] = useState(reduced ? target : 0);
  const currentRef = useRef(reduced ? target : 0);
  const firstRef = useRef(true);

  useEffect(() => {
    if (reduced) {
      currentRef.current = target;
      setVal(target);
      return;
    }
    const ctrl = animate(currentRef.current, target, {
      duration,
      delay: firstRef.current ? delay : 0,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        currentRef.current = latest;
        setVal(latest);
      },
    });
    firstRef.current = false;
    return () => ctrl.stop();
  }, [target, reduced, duration, delay]);

  return val;
}

export function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const v = useCountUp(value);
  return (
    <>
      {Math.round(v)}
      {suffix}
    </>
  );
}

export function Card({
  children,
  className = '',
  area,
  label,
  lift,
  as = 'section',
}: {
  children: React.ReactNode;
  className?: string;
  area?: string;
  label?: string;
  lift?: boolean;
  as?: 'section' | 'article';
}) {
  const Comp = as === 'article' ? motion.article : motion.section;
  return (
    <Comp
      variants={CARD_VARIANTS}
      aria-label={label}
      whileHover={lift ? { y: -4, transition: { duration: 0.36, ease: EASE_OUT } } : undefined}
      style={area ? { gridArea: area } : undefined}
      className={`relative min-w-0 rounded-[20px] border border-[#d8ddd9] bg-card p-[18px] dark:border-[#2a362e] sm:p-5 ${className}`}
    >
      {children}
    </Comp>
  );
}

export function CardTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="text-[18px] font-medium tracking-[-0.02em]">
      {children}
    </h2>
  );
}

export function Chip({
  children,
  onClick,
  icon: Icon,
}: {
  children: React.ReactNode;
  onClick: () => void;
  icon: LucideIcon;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="fy-chip fy-focus inline-flex h-9 flex-none items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors"
    >
      <Icon className="h-[15px] w-[15px]" strokeWidth={2} />
      {children}
    </button>
  );
}

export function ViewHead({
  title,
  sub,
  id,
  actions,
}: {
  title: string;
  sub: string;
  id: string;
  actions?: React.ReactNode;
}) {
  return (
    <header className="mb-4 flex flex-wrap items-end justify-between gap-4 px-1 sm:mb-6 sm:px-0">
      <div className="max-w-3xl">
        <motion.h1
          id={id}
          variants={SUBTLE_VARIANTS}
          className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[38px]"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </motion.h1>
        <motion.p variants={SUBTLE_VARIANTS} className="mt-1.5 text-muted-foreground">
          {sub}
        </motion.p>
      </div>
      {actions ? (
        <motion.div
          variants={SUBTLE_VARIANTS}
          className="flex w-full flex-wrap gap-3 sm:w-auto [&>*]:flex-1 sm:[&>*]:flex-none"
        >
          {actions}
        </motion.div>
      ) : null}
    </header>
  );
}

export function Seg({
  options,
  value,
  onChange,
  label,
  id,
}: {
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  id: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hasMeasuredRef = useRef(false);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    const measure = () => {
      const btn = btnRefs.current[value];
      if (!btn) return;
      const nextLeft = btn.offsetLeft;
      const nextWidth = btn.offsetWidth;
      setPill((prev) => {
        if (prev.ready && prev.left === nextLeft && prev.width === nextWidth) return prev;
        return { left: nextLeft, width: nextWidth, ready: true };
      });
    };

    measure();
    const raf = window.requestAnimationFrame(() => {
      hasMeasuredRef.current = true;
    });

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measure()) : null;
    if (ro && containerRef.current) {
      ro.observe(containerRef.current);
      Object.values(btnRefs.current).forEach((el) => {
        if (el) ro.observe(el);
      });
    }

    return () => {
      window.cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [value, options]);

  return (
    <div
      ref={containerRef}
      id={id}
      role="group"
      aria-label={label}
      className="fy-noscroll relative inline-flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-[#d8ddd9] bg-card p-[5px] dark:border-[#2a362e]"
    >
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={
          pill.ready
            ? { x: pill.left, width: pill.width, opacity: 1 }
            : { opacity: 0 }
        }
        transition={
          hasMeasuredRef.current
            ? { duration: 0.36, ease: EASE_OUT }
            : { duration: 0 }
        }
        className="fy-seg-pill pointer-events-none absolute bottom-[5px] left-0 top-[5px] rounded-full"
      />
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={(el) => {
              btnRefs.current[opt.id] = el;
            }}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            className={`fy-focus-in relative z-[1] h-10 flex-none whitespace-nowrap rounded-full px-[18px] text-sm font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              active ? 'text-[#f2f8f4]' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="relative">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function HighlightText({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const lower = text.toLowerCase();
  const idx = lower.indexOf(q.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark>{text.slice(idx, idx + q.length)}</mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export function Digit({ d }: { d: number }) {
  return (
    <span className="inline-block h-[1.15em] overflow-hidden leading-[1.15]">
      <motion.span
        className="grid"
        initial={{ y: '0%' }}
        animate={{ y: `${-d * 10}%` }}
        transition={{ duration: 0.55, ease: EASE_OUT }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="h-[1.15em]">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export interface ModalField {
  name: string;
  label: string;
  type: 'text' | 'select' | 'textarea';
  value: string;
  options?: string[];
  placeholder?: string;
}

export function ModalDialog({
  title,
  submit,
  fields,
  onClose,
  onSubmit,
}: {
  title: string;
  submit: string;
  fields: ModalField[];
  onClose: () => void;
  onSubmit: (values: Record<string, string>) => void;
}) {
  const headingId = useId();
  const [vals, setVals] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.name, f.value])),
  );
  const firstInputRef = useRef<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>(
    null,
  );

  useEffect(() => {
    firstInputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const inputClass =
    'mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--card)] px-3.5 text-[14.5px] text-[var(--foreground)] outline-none transition-[box-shadow,border-color] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_var(--fy-soft)]';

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
        className="w-full max-w-[440px] rounded-[22px] border border-[var(--border)] bg-[var(--card)] p-6 text-[var(--card-foreground)] shadow-[var(--fy-pop)]"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id={headingId} className="text-[20px] font-semibold tracking-[-0.02em]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="fy-focus grid h-9 w-9 place-items-center rounded-full text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(vals);
          }}
          className="mt-5 grid gap-4"
        >
          {fields.map((f, idx) => (
            <label key={f.name} className="grid text-[13.5px] font-medium text-foreground">
              {f.label}
              {f.type === 'select' ? (
                <select
                  ref={
                    idx === 0
                      ? (el) => {
                          firstInputRef.current = el;
                        }
                      : undefined
                  }
                  value={vals[f.name] ?? ''}
                  onChange={(e) => setVals((v) => ({ ...v, [f.name]: e.target.value }))}
                  className={inputClass}
                >
                  {(f.options ?? []).map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : f.type === 'textarea' ? (
                <textarea
                  ref={
                    idx === 0
                      ? (el) => {
                          firstInputRef.current = el;
                        }
                      : undefined
                  }
                  rows={3}
                  value={vals[f.name] ?? ''}
                  placeholder={f.placeholder}
                  onChange={(e) => setVals((v) => ({ ...v, [f.name]: e.target.value }))}
                  className={`${inputClass} h-auto resize-none py-2.5`}
                />
              ) : (
                <input
                  ref={
                    idx === 0
                      ? (el) => {
                          firstInputRef.current = el;
                        }
                      : undefined
                  }
                  type="text"
                  required
                  value={vals[f.name] ?? ''}
                  placeholder={f.placeholder}
                  onChange={(e) => setVals((v) => ({ ...v, [f.name]: e.target.value }))}
                  className={inputClass}
                />
              )}
            </label>
          ))}

          <div className="mt-2 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="fy-ghost fy-focus h-11 rounded-full px-5 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="fy-primary fy-focus h-11 rounded-full px-5 text-sm font-medium"
            >
              {submit}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export function ConfirmToast({ message }: { message: string | null }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[84px] z-[70] flex justify-center px-4 lg:bottom-6"
    >
      <AnimatePresence>
        {message ? (
          <motion.p
            key={message}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, transition: { duration: 0.25 } }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="max-w-full rounded-full bg-[var(--fy-950)] px-[18px] py-3 text-sm font-medium text-[#f1f8f3] shadow-[0_16px_40px_-14px_rgb(13_58_35/0.6)]"
          >
            {message}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function HeroFacetPattern() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const dotsId = `fy-dots-${uid}`;
  const maskBlId = `fy-mask-bl-${uid}`;
  const maskTrId = `fy-mask-tr-${uid}`;
  const gradBlId = `fy-grad-bl-${uid}`;
  const gradTrId = `fy-grad-tr-${uid}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full text-[var(--fy-200)]"
    >
      <defs>
        <pattern
          id={dotsId}
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <circle cx="6" cy="6" r="3.4" fill="currentColor" fillOpacity="0.22" />
          <circle cx="17" cy="17" r="2.1" fill="currentColor" fillOpacity="0.14" />
        </pattern>
        <radialGradient id={gradBlId} cx="12%" cy="92%" r="48%">
          <stop offset="0%" stopColor="white" stopOpacity="0.95" />
          <stop offset="65%" stopColor="white" stopOpacity="0.35" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gradTrId} cx="84%" cy="8%" r="46%">
          <stop offset="0%" stopColor="white" stopOpacity="0.85" />
          <stop offset="60%" stopColor="white" stopOpacity="0.3" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={maskBlId}>
          <rect width="1200" height="400" fill={`url(#${gradBlId})`} />
        </mask>
        <mask id={maskTrId}>
          <rect width="1200" height="400" fill={`url(#${gradTrId})`} />
        </mask>
      </defs>

      {/* Overlapping translucent diagonal bands creating faceted geometric planes */}
      <polygon points="-100,-40 420,-40 1200,380 1200,460 720,460 -100,40" fill="currentColor" fillOpacity="0.065" />
      <polygon points="180,-60 760,-60 1260,220 1260,340 480,-20" fill="currentColor" fillOpacity="0.075" />
      <polygon points="-120,130 560,460 -120,460" fill="currentColor" fillOpacity="0.08" />

      {/* Counter-angled crossing bands for stepped diamond/triangle facets */}
      <polygon points="480,-60 780,-60 540,460 220,460" fill="currentColor" fillOpacity="0.06" />
      <polygon points="820,-60 1120,-60 880,460 610,460" fill="currentColor" fillOpacity="0.07" />
      <polygon points="1020,-40 1280,140 1280,440 760,440" fill="currentColor" fillOpacity="0.055" />

      {/* Subtle diagonal slicing highlight */}
      <polygon points="140,440 1240,30 1240,180 420,440" fill="currentColor" fillOpacity="0.06" />

      {/* Soft halftone dot clusters in bottom-left and top-right corners */}
      <rect width="1200" height="400" fill={`url(#${dotsId})`} mask={`url(#${maskBlId})`} />
      <rect width="1200" height="400" fill={`url(#${dotsId})`} mask={`url(#${maskTrId})`} />
    </svg>
  );
}

