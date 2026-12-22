"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DEMOS } from "@/lib/demos";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function DemoPlayer({ className = "" }: { className?: string }) {
  const [active, setActive] = useState(0);
  const [missing, setMissing] = useState<Record<string, boolean>>({});
  const demo = DEMOS[active];

  return (
    <div className={`min-w-0 max-w-full `}>
      <div
        className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[var(--color-line)] shadow-[0_30px_60px_-24px_rgba(11,79,74,0.3)]"
        style={{
          background:
            "linear-gradient(160deg, var(--color-teal-grad-a), var(--color-teal-grad-b))",
        }}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={demo.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.22, ease: EASE_OUT } }}
            exit={{ opacity: 0, transition: { duration: 0.12, ease: EASE_OUT } }}
            className="absolute inset-0"
          >
            {missing[demo.id] ? (
              <ComingSoon title={demo.title} />
            ) : (
              <video
                src={demo.src}
                poster={demo.poster}
                controls
                playsInline
                preload="metadata"
                onError={() => setMissing((m) => ({ ...m, [demo.id]: true }))}
                className="h-full w-full object-contain"
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        role="tablist"
        aria-label="Product demos"
        className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0"
      >
        {DEMOS.map((d, i) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`btn-tap shrink-0 rounded-full px-4 py-2 text-[13px] font-medium ${
              active === i
                ? "bg-[var(--color-teal-deep)] text-white"
                : "bg-[var(--color-paper-raised)] text-[var(--color-ink)]/65 ring-1 ring-[var(--color-line)] hover:text-[var(--color-teal-deep)]"
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      <p className="mt-3 text-[14px] leading-relaxed text-[var(--color-ink)]/60">
        {demo.desc}
      </p>
    </div>
  );
}

function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
        <circle cx="26" cy="26" r="25" stroke="white" strokeOpacity="0.35" strokeWidth="1.5" />
        <path d="M21 17L36 26L21 35V17Z" fill="white" fillOpacity="0.9" />
      </svg>
      <p className="mt-4 font-display text-lg font-semibold text-white">{title}</p>
      <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-white/55">
        Demo video coming soon
      </p>
      <svg viewBox="0 0 280 50" className="mt-6 w-48 opacity-80" aria-hidden="true">
        <motion.path
          d="M4 42 L56 32 L96 37 L146 14 L196 20 L238 6 L276 11"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: EASE_OUT }}
        />
        <circle cx="276" cy="11" r="3.5" fill="var(--color-gold)" />
      </svg>
    </div>
  );
}
