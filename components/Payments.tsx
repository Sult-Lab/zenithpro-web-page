"use client";

import { motion } from "framer-motion";

const POINTS = [
  {
    title: "Every payment method your customers use",
    desc: "Cash, card, bank transfer, split payments, or store credit all built into the same four-step checkout, not bolted on afterward.",
  },
  {
    title: "You keep your money",
    desc: "ZenithPro is pure software. It never holds or touches customer funds — payments settle straight to your own bank account, on your own terms.",
  },
  {
    title: "A printed receipt, every time",
    desc: "Every sale closes out with a professional printed receipt no manual writing, no disputes over what was sold or for how much.",
  },
];

export default function Payments() {
  return (
    <section id="payments" className="container-px mx-auto max-w-7xl py-20 md:py-28">
      <div className="grid gap-14 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="order-2 md:order-1"
        >
          <div className="mx-auto max-w-[280px] rounded-2xl border border-[var(--color-line)] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(11,79,74,0.3)]">
            <p className="text-center font-display text-sm font-semibold text-[var(--color-ink)]">
              ZenithPro Store
            </p>
            <p className="text-center font-mono text-[10px] uppercase tracking-wide text-[var(--color-ink)]/40">
              Receipt #A241
            </p>
            <div className="mt-4 space-y-2 border-y border-dashed border-[var(--color-line)] py-4">
              {[
                ["Bag of rice — 50kg", "₦42,000"],
                ["Cooking gas refill", "₦8,500"],
                ["Phone case ×3", "₦6,000"],
              ].map(([item, amount]) => (
                <div key={item} className="flex justify-between text-[13px] text-[var(--color-ink)]/75">
                  <span>{item}</span>
                  <span>{amount}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between font-display text-[15px] font-semibold text-[var(--color-ink)]">
              <span>Total</span>
              <span>₦56,500</span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="rounded-full bg-[var(--color-teal-deep)]/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-[var(--color-teal-deep)]">
                Transfer
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide text-[var(--color-gold-dark)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]" />
                Printed
              </span>
            </div>
          </div>
        </motion.div>

        <div className="order-1 md:order-2">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--color-gold-dark)]">
            Payments & receipts
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
            Built around how Nigerian businesses actually sell
          </h2>
          <div className="mt-8 space-y-7">
            {POINTS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-ink)]/65">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
