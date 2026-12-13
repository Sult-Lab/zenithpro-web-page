"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Wordmark } from "./Logo";
import GooglePlayBadge from "./GooglePlayBadge";

const LINKS = [
  { label: "Product", href: "/#product" },
  { label: "Offline-first", href: "/#offline" },
  { label: "Who it's for", href: "/#segments" },
  { label: "How to use", href: "/how-to-use" },
  { label: "Demo", href: "/demo" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)]/70 bg-[var(--color-paper)]/85 backdrop-blur-md">
      <nav className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between md:h-20">
        <Link href="/#top" className="shrink-0">
          <Wordmark className="text-lg md:text-xl" />
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-body text-[15px] text-[var(--color-ink)]/75 transition-colors hover:text-[var(--color-teal-deep)]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#request-demo"
            className="btn-tap rounded-full border border-[var(--color-line)] px-5 py-2.5 text-[14px] font-medium text-[var(--color-ink)]/80 hover:border-[var(--color-teal-deep)] hover:text-[var(--color-teal-deep)]"
          >
            Request a demo
          </Link>
          <GooglePlayBadge className="!px-4 !py-2" />
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-teal-deep)] md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {open ? (
              <path d="M4 4L18 18M18 4L4 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M2 6H20M2 11H20M2 16H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: { duration: 0.15, ease: [0.23, 1, 0.32, 1] },
            }}
            className="overflow-hidden border-t border-[var(--color-line)]/70 bg-[var(--color-paper)] md:hidden"
          >
            <ul className="container-px mx-auto flex max-w-7xl flex-col gap-1 py-4">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-2 py-3 text-base text-[var(--color-ink)]/80 hover:bg-[var(--color-paper-raised)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 flex flex-col gap-3 px-2">
                <Link
                  href="/#request-demo"
                  onClick={() => setOpen(false)}
                  className="btn-tap rounded-full border border-[var(--color-line)] px-4 py-3 text-center text-[15px] font-medium text-[var(--color-ink)]/80"
                >
                  Request a demo
                </Link>
                <GooglePlayBadge className="w-full justify-center" />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
