import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoPlayer from "@/components/DemoPlayer";
import RequestDemoSection from "@/components/RequestDemoSection";

export const metadata: Metadata = {
  title: "See ZenithPro in action — Demo",
  description:
    "Watch ZenithPro's checkout, receipt printing, barcode scanning, inventory and production features, or request a live demo for your business.",
};

export default function DemoPage() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />

      <section className="container-px mx-auto max-w-4xl pt-14 pb-4 md:pt-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--color-gold-dark)]">
            See it in action
          </p>
          <h1 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
            Watch ZenithPro run a real sale, start to finish
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--color-ink)]/65">
            Short clips of the features businesses use every day — or skip
            ahead and request a live walkthrough.
          </p>
        </div>
        <DemoPlayer className="mt-10" />
      </section>

      <RequestDemoSection />
      <Footer />
    </main>
  );
}
