import { Fingerprint, LockSimple } from "@phosphor-icons/react/dist/ssr";

/*
 * Vault vignette (Benefits row 3, "Solo para ti"). An illustration, not a
 * screenshot: a short stack of pages rises from the bottom edge; the front
 * page is veiled (its lines are soft bars under a blur) and sealed by a
 * fingerprint. Built only from system surfaces, hairlines, the accent and
 * Phosphor icons, over a dot grid drawn as an SVG pattern (no gradients).
 *
 * The scene keeps the 16:10 proportion of the tablet scenes around it, and
 * every position is a percentage of it, so the composition holds from a
 * 358px phone column to the 790px desktop scene.
 */

const LINE_WIDTHS = [
  "w-full",
  "w-11/12",
  "w-full",
  "w-2/3",
  "w-0",
  "w-full",
  "w-10/12",
  "w-full",
  "w-11/12",
  "w-3/4",
];

export default function VaultVignette() {
  return (
    <div
      role="img"
      aria-label="Ilustración: una página guardada en la bóveda aparece velada y se abre con tu huella."
      className="relative isolate aspect-16/10 overflow-hidden rounded-3xl bg-surface-1 ring-1 ring-line lg:rounded-4xl"
    >
      <DotGrid />

      {/* Page stack: two pages peek out behind the veiled front page, which
          runs off the bottom edge like a sheet rising from a notebook. */}
      <div className="absolute top-[16%] left-1/2 w-[58%] -translate-x-1/2 sm:w-1/2">
        <span
          aria-hidden="true"
          className="absolute inset-x-[10%] -top-4 h-full rounded-2xl bg-surface-2 ring-1 ring-white/5 md:-top-6"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-[5%] -top-2 h-full rounded-2xl bg-surface-3 ring-1 ring-white/5 md:-top-3"
        />

        <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-surface-3 ring-1 ring-white/10 shadow-device-front">
          {/* The veiled content: a title and two paragraphs, softly blurred. */}
          <div className="flex flex-col gap-2 p-4 blur-xs md:gap-4 md:p-8">
            <span className="h-2 w-1/2 rounded-full bg-white/25 md:h-3" />
            <span className="my-1 h-px w-full bg-white/10 md:my-2" />
            {LINE_WIDTHS.map((width, index) => (
              <span key={index} className={`h-1 rounded-full bg-white/15 md:h-2 ${width}`} />
            ))}
          </div>

          <span className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-surface-4 ring-1 ring-white/10 md:top-6 md:right-6 md:size-8">
            <LockSimple aria-hidden="true" className="size-3 text-fg-secondary md:size-4" />
          </span>
        </div>
      </div>

      {/* Fingerprint seal, centred on the visible part of the front page. The
          outer ring pulses twice when the scene is revealed (data-seal-pulse,
          globals.css), then rests; still, it stays drawn. */}
      <div className="absolute top-[60%] left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <span
          aria-hidden="true"
          data-seal-pulse=""
          className="absolute size-24 rounded-full ring-1 ring-accent/40 md:size-40"
        />
        <span
          aria-hidden="true"
          className="absolute size-20 rounded-full ring-1 ring-accent/15 md:size-32"
        />
        <span className="relative flex size-14 items-center justify-center rounded-full bg-canvas ring-1 ring-accent/50 shadow-glow md:size-20">
          <Fingerprint aria-hidden="true" className="size-8 text-accent md:size-10" />
        </span>
      </div>
    </div>
  );
}

function DotGrid() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full text-white/10">
      <defs>
        <pattern id="vault-dot-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="0.75" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#vault-dot-grid)" />
    </svg>
  );
}
