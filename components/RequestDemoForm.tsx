"use client";

import { useState } from "react";
import { SUPPORT_EMAIL } from "@/lib/config";

const BUSINESS_TYPES = [
  "Retail / shop",
  "Wholesale / distribution",
  "Food & beverage",
  "Manufacturing / production",
  "Agriculture / poultry",
  "Services (laundry, salon, repair, etc.)",
  "Pharmacy / health store",
  "Hardware / building materials",
  "Other",
];

export default function RequestDemoForm() {
  const [form, setForm] = useState({
    name: "",
    business: "",
    type: BUSINESS_TYPES[0],
    phone: "",
    email: "",
    notes: "",
  });

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = `Demo request — ${form.business || "ZenithPro"}`;
    const body = [
      `Name: ${form.name}`,
      `Business name: ${form.business}`,
      `Business type: ${form.type}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      "",
      "Notes:",
      form.notes || "—",
    ].join("\n");

    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--color-line)] bg-white px-4 py-3 text-[15px] text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-teal-deep)]";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-6 md:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">
            Your name
          </span>
          <input
            required
            className={inputClass}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">
            Business name
          </span>
          <input
            required
            className={inputClass}
            value={form.business}
            onChange={(e) => update("business", e.target.value)}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">
            Business type
          </span>
          <select
            className={inputClass}
            value={form.type}
            onChange={(e) => update("type", e.target.value)}
          >
            {BUSINESS_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">
            Phone number
          </span>
          <input
            required
            type="tel"
            className={inputClass}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">
            Email
          </span>
          <input
            required
            type="email"
            className={inputClass}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">
            Anything specific you&apos;d like us to cover?
          </span>
          <textarea
            rows={3}
            className={inputClass}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
          />
        </label>
      </div>

      <button
        type="submit"
        className="btn-tap mt-6 w-full rounded-full bg-[var(--color-teal-deep)] px-6 py-3.5 text-[15px] font-medium text-white hover:bg-[var(--color-teal-grad-a)] sm:w-auto"
      >
        Request a demo
      </button>
      <p className="mt-3 text-[13px] text-[var(--color-ink)]/50">
        This opens your email app with the details filled in — we reply
        within one business day.
      </p>
    </form>
  );
}
