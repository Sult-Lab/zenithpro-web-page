import Image from "next/image";
import { PLAY_STORE_URL, PLAY_STORE_LIVE } from "@/lib/config";

// Uses the official "Get it on Google Play" badge artwork
// (/public/google-play-badge.png). Google's brand rules say not to
// alter the badge, so size it with `height` only.
export default function GooglePlayBadge({
  className = "",
  height = 52,
}: {
  className?: string;
  height?: number;
}) {
  // Until the Play Store listing is public, send people to the demo
  // request instead of a dead link. Flip PLAY_STORE_LIVE in lib/config.ts.
  const href = PLAY_STORE_LIVE ? PLAY_STORE_URL : "/#request-demo";

  return (
    <a
      href={href}
      target={PLAY_STORE_LIVE ? "_blank" : undefined}
      rel={PLAY_STORE_LIVE ? "noopener noreferrer" : undefined}
      aria-label="Get it on Google Play"
      className={`btn-tap inline-block shrink-0 ${className}`}
    >
      <Image
        src="/google-play-badge.png"
        alt="Get it on Google Play"
        width={564}
        height={168}
        style={{ height, width: "auto" }}
        priority
      />
    </a>
  );
}
