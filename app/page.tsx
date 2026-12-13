import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RequestDemoForm from "@/components/RequestDemoForm";

export const metadata: Metadata = {
  title: "See ZenithPro in action Demo",
  description: "Watch ZenithPro's sales, inventory, and production features in action, or request a live demo for your business.",
};

const VIDEOS = [
  {
    title: "Sales & checkout",
    desc: "Cash, card, transfer, split, or debt ringing up a sale in under a minute.",
    src: "", // TODO: add video src (mp4 url or embed) once recorded
  },
  {
    title: "Inventory & barcode scanning",
    desc: "Scanning a product at checkout and watching stock update live.",
    src: "",
  },
  {
    title: "Materials, recipes & production",
    desc: "Turning raw materials into finished stock through a production order.",
    src: "",
  },
  {
    title: "Receipt printing",
    desc: "A sale completing and printing straight to the receipt printer.",
    src: "",
  },
];

function VideoCard({ title, desc, src }: { title: string; desc: string; src: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper-raised)]">
      <div className="flex aspect-video items-center justify-center bg-[var(--color-teal-deep)]/[0.06]">
        {src ? (
          <video src={src} controls className="h-full w-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-[var(--color-teal-deep)]/50">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1.5" />
              <path d="M16 13L28 20L16 27V13Z" fill="currentColor" />
            </svg>
            <span className="font-mono text-[11px] uppercase tracking-wide">Video coming soon</span>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-base font-semibold text-[var(--color-ink)]">{title}</h3>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-ink)]/65">{desc}</p>
      </div>
    </div>
  );
}

export default function DemoPage() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />

      <section className="container-px mx-auto max-w-7xl pt-14 pb-16 md:pt-20">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
            Watch ZenithPro run a real sale, start to finish
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--color-ink)]/65">
            A few short clips of the features businesses use every day
            or skip straight to a live walkthrough with your own data.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {VIDEOS.map((v) => (
            <VideoCard key={v.title} {...v} />
          ))}
        </div>
      </section>

      <section id="request-demo" className="container-px mx-auto max-w-3xl pb-20 md:pb-28">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-balance font-display text-2xl font-semibold tracking-tight text-[var(--color-ink)] md:text-3xl">
            Prefer a live walkthrough?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink)]/65">
            Tell us a bit about your business and we&apos;ll show you
            exactly how ZenithPro fits into how you already work.
          </p>
        </div>
        <div className="mt-8">
          <RequestDemoForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
