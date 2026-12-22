"use client";

import { motion } from "framer-motion";
import GooglePlayBadge from "./GooglePlayBadge";
import DemoPlayer from "./DemoPlayer";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-24">
      {/* Ambient gradient wash, kept subtle to stay light */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-[0.12] blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-teal-grad-a), transparent 70%)" }}
      />

      <div className="container-px relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-paper-raised)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-muted)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]" />
            Business management that works offline
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE_OUT }}
            className="text-balance font-display text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.02em] text-[var(--color-ink)] md:text-[3.2rem]"
          >
            Run your business.
            <br />
            Even when the network doesn&apos;t.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT }}
            className="mt-6 max-w-md text-balance text-lg leading-relaxed text-[var(--color-ink)]/70"
          >
            Sales, stock, receipts, customers and production in one app
            for shops, wholesalers, producers and service businesses
            across Nigeria.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: EASE_OUT }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <GooglePlayBadge />
            <a
              href="/#request-demo"
              className="btn-tap rounded-full border border-[var(--color-line)] px-7 py-3.5 text-[15px] font-medium text-[var(--color-ink)]/80 hover:border-[var(--color-teal-deep)] hover:text-[var(--color-teal-deep)]"
            >
              Request a demo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3 font-mono text-[12px] uppercase tracking-[0.06em] text-[var(--color-muted)]"
          >
            <span>Receipt printing</span>
            <span>Barcode scanning</span>
            <span>Works offline</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT }}
          className="relative w-full min-w-0"
        >
          <DemoPlayer />
        </motion.div>
      </div>
    </section>
  );
}
