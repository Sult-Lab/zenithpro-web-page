"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const GUIDES = [
  {
    label: "Retail & shops",
    steps: [
      "Add your products with prices and, if you sell variants (sizes, colors), set those up per product.",
      "Print or assign barcodes so checkout is a scan, not a search.",
      "Ring up sales with Cash, Card, Transfer, Split, or Debt stock deducts automatically.",
      "Check the Inventory tab any time for live stock levels and low-stock alerts.",
    ],
  },
  {
    label: "Wholesale & distribution",
    steps: [
      "Set up products with bulk unit types (carton, bag, dozen) alongside single-unit pricing.",
      "Use Customers to track repeat buyers and running balances for businesses that buy on account.",
      "Record Debt sales for buyers paying over time, and log repayments as they come in.",
      "Pull a Sales Report by date range to see volume by customer or product.",
    ],
  },
  {
    label: "Food & beverage",
    steps: [
      "Add menu items or products, using decimal unit types (kg, litres) for anything sold by weight or volume.",
      "Set up Materials for raw ingredients and Recipes linking them to what you sell.",
      "Use Production Orders to turn materials into finished stock stock updates the moment a batch completes.",
      "Checkout and receipt printing work the same as any other sale.",
    ],
  },
  {
    label: "Manufacturing & production",
    steps: [
      "Define Materials (raw inputs) with their own stock levels and low-stock alerts.",
      "Build Recipes specifying how much of each material a finished product needs.",
      "Start a Production Order to move it from Draft to In Progress materials deduct automatically.",
      "Complete the order to credit finished stock (or fulfill a specific customer order directly).",
    ],
  },
  {
    label: "Services (laundry, salons, repairs)",
    steps: [
      "Add your services as products, priced per job or per unit (e.g. per kg for laundry).",
      "Log a sale per customer visit Transfer and Debt both work well for repeat clients.",
      "Use Customers to keep a history of who's been in and what they're owed or have paid.",
      "Track Expenses (supplies, utilities) separately to see real margins, not just revenue.",
    ],
  },
];

export default function HowToUsePage() {
  const [active, setActive] = useState(0);

  return (
    <main className="overflow-x-hidden">
      <Navbar />

      <section className="container-px mx-auto max-w-7xl pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--color-gold-dark)]">
            Getting started
          </p>
          <h1 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
            How to use ZenithPro for your kind of business
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--color-ink)]/65">
            The core app is the same for everyone — these are the setup
            steps that matter most depending on what you sell.
          </p>
        </div>

        <div className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2">
          {GUIDES.map((g, i) => (
            <button
              key={g.label}
              onClick={() => setActive(i)}
              className={`btn-tap rounded-full px-4 py-2.5 text-[13px] font-medium ${
                active === i
                  ? "bg-[var(--color-teal-deep)] text-white"
                  : "bg-[var(--color-paper-raised)] text-[var(--color-ink)]/60 hover:text-[var(--color-teal-deep)]"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="relative mx-auto mt-10 min-h-[320px] max-w-2xl">
          <AnimatePresence>
            <motion.ol
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.23, 1, 0.32, 1] } }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] } }}
              className="absolute inset-x-0 space-y-4"
            >
              {GUIDES[active].steps.map((step, i) => (
                <li
                  key={step}
                  className="flex gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-teal-deep)] font-mono text-[12px] font-medium text-white">
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-relaxed text-[var(--color-ink)]/75">{step}</span>
                </li>
              ))}
            </motion.ol>
          </AnimatePresence>
        </div>

        <div className="mx-auto mt-16 max-w-2xl rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-6 text-center">
          <p className="text-[15px] text-[var(--color-ink)]/70">
            Don&apos;t see your business type, or want a walkthrough on
            your own data?
          </p>
          <a
            href="/demo#request-demo"
            className="btn-tap mt-4 inline-flex rounded-full bg-[var(--color-teal-deep)] px-6 py-3 text-[14px] font-medium text-white hover:bg-[var(--color-teal-grad-a)]"
          >
            Request a demo
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
