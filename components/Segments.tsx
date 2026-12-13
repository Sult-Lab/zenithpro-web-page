"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SEGMENTS = [
  {
    label: "Retail & shops",
    headline: "From Computer Village to your corner store",
    detail:
      "Variants, stock levels, and low-stock alerts that stay accurate whether you're behind a counter in Alaba or in a shop with one bar of signal.",
  },
  {
    label: "Wholesale & distribution",
    headline: "Bulk pricing and customer balances, sorted",
    detail:
      "Carton and bag unit types, running balances for buyers on account, and a sales report that breaks volume down by customer.",
  },
  {
    label: "Food & beverage",
    headline: "Recipes that actually deduct stock",
    detail:
      "Materials, recipes, and production orders — complete a batch and watch the raw materials come off, and finished stock go on, atomically.",
  },
  {
    label: "Manufacturing & production",
    headline: "From raw material to finished product",
    detail:
      "Define materials, build recipes, and run production orders that track every batch — paint, chemicals, FMCG, or anything else you produce.",
  },
  {
    label: "Agriculture & poultry",
    headline: "Production and sales, in one place",
    detail:
      "Track feed and material stock going in, finished output coming out, and sales going to customers or markets — all tied together.",
  },
  {
    label: "Services",
    headline: "Customers, debt, and repeat business",
    detail:
      "Track every client's history and balance. Know who's paid, who owes, and who's due for a follow-up — without a notebook.",
  },
  {
    label: "Pharmacy & health stores",
    headline: "Stock accuracy where it matters most",
    detail:
      "Expiry tracking, low-stock alerts, and barcode scanning at checkout — built for inventory you can't afford to get wrong.",
  },
  {
    label: "Hardware & building materials",
    headline: "Mixed units, handled without extra work",
    detail:
      "Sell by the piece, bag, metre, or carton — all in the same product catalog, with stock that stays accurate across every unit type.",
  },
];

const ALSO_FOR = [
  "Supermarkets",
  "Boutiques",
  "Electronics shops",
  "Salons & barbershops",
  "Laundromats",
  "Paint & chemical producers",
  "Poultry farms",
  "Provision stores",
  "Restaurants & food vendors",
];

export default function Segments() {
  const [active, setActive] = useState(0);

  return (
    <section id="segments" className="container-px mx-auto max-w-7xl py-20 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--color-gold-dark)]">
          Who it&apos;s for
        </p>
        <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          One app, however your business runs
        </h2>
      </div>

      <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
        {SEGMENTS.map((s, i) => (
          <button
            key={s.label}
            onClick={() => setActive(i)}
            className={`btn-tap rounded-full px-5 py-2.5 text-[14px] font-medium ${
              active === i
                ? "bg-[var(--color-teal-deep)] text-white"
                : "bg-[var(--color-paper-raised)] text-[var(--color-ink)]/60 hover:text-[var(--color-teal-deep)]"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="relative mx-auto mt-10 min-h-[240px] max-w-3xl">
        <AnimatePresence>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.23, 1, 0.32, 1] } }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] } }}
            className="absolute inset-x-0 rounded-3xl border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-10 text-center md:p-14"
          >
            <h3 className="text-balance font-display text-2xl font-semibold text-[var(--color-ink)] md:text-[1.75rem]">
              {SEGMENTS[active].headline}
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-[var(--color-ink)]/65">
              {SEGMENTS[active].detail}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-2 gap-y-2 text-center">
        <span className="font-mono text-[11px] uppercase tracking-wide text-[var(--color-muted)]">
          Also a great fit for:
        </span>
        {ALSO_FOR.map((label) => (
          <span
            key={label}
            className="rounded-full bg-[var(--color-teal-deep)]/[0.06] px-3 py-1 text-[13px] text-[var(--color-ink)]/65"
          >
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}
