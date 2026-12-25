import { PLAY_STORE_URL } from "@/lib/site";
import { cx } from "./cx";

/**
 * PlayStoreButton: the page's one primary action, opening the Google Play
 * listing (S3). Use the default size in the hero, Plans and the final call
 * to action, always with the same label, and `size="compact"` only inside
 * the navigation island. Never place a competing button next to it.
 *
 *   <PlayStoreButton />
 *   <PlayStoreButton size="compact" />
 *
 * Default: 48px tall, `text-base` semibold, 8/12px padding (skill B1/B2).
 * Compact: 36px tall (44px below `md`, where it is pressed with a thumb),
 * `text-sm` semibold, visible label "Descargar". The default size carries
 * `data-play-cta`, which MobileDownloadBar watches to stay out of its way.
 * States: hover lifts the surface tone, press scales to 0.98, focus shows the
 * global accent ring.
 */
export default function PlayStoreButton({
  size = "default",
  className,
  onClick,
}: {
  size?: "default" | "compact";
  className?: string;
  onClick?: () => void;
}) {
  const compact = size === "compact";

  return (
    <a
      href={PLAY_STORE_URL}
      onClick={onClick}
      data-play-cta={compact ? undefined : ""}
      aria-label={compact ? "Descargar Stars Alike en Google Play" : undefined}
      className={cx(
        "group/play relative inline-flex shrink-0 items-center rounded-full bg-fg font-semibold text-canvas",
        "transition-[background-color,box-shadow,scale] duration-300 ease-fluid",
        "hover:bg-fg/90 hover:ring-4 hover:ring-accent/18 active:scale-[0.98]",
        compact
          ? "min-h-9 gap-2 px-3 py-2 text-sm max-md:min-h-11"
          : "min-h-12 gap-2 px-3 py-2 text-base",
        className,
      )}
    >
      <GooglePlayGlyph className={compact ? "size-4" : "size-5"} />
      <span className={compact ? undefined : "pr-2"}>
        {compact ? "Descargar" : "Descargar en Google Play"}
      </span>
    </a>
  );
}

/** The Google Play triangle in its brand colors (decorative). */
function GooglePlayGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 36"
      className={cx(
        "shrink-0 transition-transform duration-300 ease-fluid group-hover/play:translate-x-0.5",
        className,
      )}
    >
      <path
        d="M2.4 2.6 18.8 18 2.4 33.4A4 4 0 0 1 1 30.3V5.7a4 4 0 0 1 1.4-3.1Z"
        fill="#34A853"
      />
      <path
        d="m18.8 18 4.7-4.4 5.6 3.2c1.2.7 1.2 1.7 0 2.4l-5.6 3.2-4.7-4.4Z"
        fill="#FBBC04"
      />
      <path d="M2.4 2.6A3.8 3.8 0 0 1 6.8 2l16.7 11.6-4.7 4.4L2.4 2.6Z" fill="#4285F4" />
      <path d="m18.8 18 4.7 4.4L6.8 34a3.8 3.8 0 0 1-4.4-.6L18.8 18Z" fill="#EA4335" />
    </svg>
  );
}
