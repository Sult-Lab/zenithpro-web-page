import { PLAY_STORE_URL, PLAY_STORE_LIVE } from "@/lib/config";

export default function GooglePlayBadge({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  // Until the Play Store listing is public, send people to the demo
  // request instead of a dead link. Flip PLAY_STORE_LIVE in lib/config.ts.
  const href = PLAY_STORE_LIVE ? PLAY_STORE_URL : "/#request-demo";

  const tone =
    variant === "light"
      ? "bg-white text-[var(--color-teal-deep)] hover:bg-[var(--color-paper)]"
      : "bg-[var(--color-teal-deep)] text-white hover:bg-[var(--color-teal-grad-a)]";
  const sub = variant === "light" ? "text-[var(--color-teal-deep)]/60" : "text-white/70";

  return (
    <a
      href={href}
      target={PLAY_STORE_LIVE ? "_blank" : undefined}
      rel={PLAY_STORE_LIVE ? "noopener noreferrer" : undefined}
      className={`btn-tap inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-[15px] font-medium ${tone} ${className}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3.6 2.2c-.4.3-.6.8-.6 1.4v17c0 .6.2 1 .6 1.4l.1.1L13.6 12 3.7 2.1l-.1.1Z" />
        <path d="M17 8.4l-3-1.7L10 10l4 4 3-1.7c.9-.5 1.5-1.2 1.5-2 0-.8-.6-1.4-1.5-1.9Z" opacity=".75" />
        <path d="M14 14l-3.9 3.9L17 13.6l-3 .4Z" opacity=".6" />
        <path d="M4 20.5 13.6 12 4 3.5a1.6 1.6 0 0 0-.2 1v15c0 .4.1.7.2 1Z" opacity=".9" />
      </svg>
      <span className="text-left leading-tight">
        <span className={`block text-[10px] uppercase tracking-wide ${sub}`}>
          {PLAY_STORE_LIVE ? "Get it on" : "Coming soon to"}
        </span>
        <span className="block text-[15px] font-semibold">Google Play</span>
      </span>
    </a>
  );
}
