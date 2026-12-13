"use client";

import { useState } from "react";
import { SUPPORT_EMAIL } from "@/lib/config";
import { BUSINESS_TYPES } from "@/lib/businessTypes";

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full rounded-xl border border-[var(--color-line)] bg-white px-4 py-3 text-[15px] text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-teal-deep)]";

export default function RequestDemoForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    business: "",
    type: BUSINESS_TYPES[0] as string,
    phone: "",
    email: "",
    notes: "",
    website: "", // honeypot
  });

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    `Demo request — ${form.business || "ZenithPro"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nBusiness: ${form.business}\nType: ${form.type}\nPhone: ${form.phone}\nEmail: ${form.email}\n\n${form.notes}`
  )}`;

  if (status === "sent") {
    return (
      <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-8 text-center md:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-teal-deep)] text-white">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <path d="M5 11.5L9.5 16L17 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-[var(--color-ink)]">
          Request received
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink)]/65">
          Thanks, {form.name.split(" ")[0] || "there"}. We&apos;ll reach out on
          the phone number or email you gave us to set up your demo.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-6 md:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">Your name</span>
          <input required autoComplete="name" className={inputClass} value={form.name} onChange={(e) => update("name", e.target.value)} />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">Business name</span>
          <input required autoComplete="organization" className={inputClass} value={form.business} onChange={(e) => update("business", e.target.value)} />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">Business type</span>
          <select className={inputClass} value={form.type} onChange={(e) => update("type", e.target.value)}>
            {BUSINESS_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">Phone number</span>
          <input required type="tel" autoComplete="tel" className={inputClass} value={form.phone} onChange={(e) => update("phone", e.target.value)} />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">Email</span>
          <input required type="email" autoComplete="email" className={inputClass} value={form.email} onChange={(e) => update("email", e.target.value)} />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-[13px] font-medium text-[var(--color-ink)]/70">
            Anything specific you&apos;d like us to cover? (optional)
          </span>
          <textarea rows={3} className={inputClass} value={form.notes} onChange={(e) => update("notes", e.target.value)} />
        </label>

        {/* Honeypot — hidden from people, bots fill it in */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-tap mt-6 w-full rounded-full bg-[var(--color-teal-deep)] px-6 py-3.5 text-[15px] font-medium text-white hover:bg-[var(--color-teal-grad-a)] disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Request a demo"}
      </button>

      {status === "error" ? (
        <p role="alert" className="mt-3 text-[14px] leading-relaxed text-[#A3402F]">
          We couldn&apos;t send that just now.{" "}
          <a href={mailto} className="font-medium underline underline-offset-2">
            Email us the same details instead
          </a>
          .
        </p>
      ) : (
        <p className="mt-3 text-[13px] text-[var(--color-ink)]/50">
          We&apos;ll contact you to book a time that suits you.
        </p>
      )}
    </form>
  );
}
