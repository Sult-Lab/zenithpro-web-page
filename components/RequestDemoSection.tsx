"use client";

import { motion } from "framer-motion";
import GooglePlayBadge from "./GooglePlayBadge";
import RequestDemoForm from "./RequestDemoForm";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const POINTS = [
  "A short walkthrough built around your kind of business",
  "See checkout, receipts, barcode scanning and stock live",
  "Ask anything setup, pricing, how your data is handled",
];

export default function RequestDemoSection() {
  return (
    <section id="request-demo" className="container-px mx-auto max-w-7xl py-20 md:py-28">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-[2rem] p-8 md:p-12"
          style={{ background: "linear-gradient(150deg, var(--color-teal-grad-a), var(--color-teal-grad-b))" }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--color-gold)" }}
          />
          <p className="relative font-mono text-[11px] uppercase tracking-[0.08em] text-white/55">
            Request a demo
          </p>
          <h2 className="relative mt-4 text-balance font-display text-3xl font-semibold leading-tight text-white md:text-4xl">
            See ZenithPro running your kind of business.
          </h2>
          <ul className="relative mt-7 space-y-3.5">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-white/80">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]" />
                {p}
              </li>
            ))}
          </ul>
          <div className="relative mt-9">
            <p className="mb-3 text-[13px] text-white/60">Or get the app directly</p>
            <GooglePlayBadge />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
        >
          <RequestDemoForm />
        </motion.div>
      </div>
    </section>
  );
}
