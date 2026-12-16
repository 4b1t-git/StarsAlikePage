import { Fingerprint, LockSimple, LockSimpleOpen } from "@phosphor-icons/react/dist/ssr";

/*
 * Vault vignette (Benefits row 3, "Solo para ti"). An illustration, not a
 * screenshot: a short stack of pages rises from the bottom edge; the front
 * page is veiled (its writing under a blur) and sealed by a fingerprint.
 * Built only from system surfaces, hairlines, the accent and Phosphor icons,
 * over a dot grid drawn as an SVG pattern (no gradients).
 *
 * It plays what the vault does, on a loop (globals.css, "Vault loop"): the
 * seal is pressed and sends out a ring, the veil lifts and the writing can be
 * read, the lock opens; after a while the page veils itself again. Filter,
 * opacity and transform only. Still (reduced motion, no CSS animation) it
 * rests veiled and sealed.
 *
 * The scene keeps the 16:10 proportion of the tablet scenes around it, and
 * every position is a percentage of it, so the composition holds from a
 * 358px phone column to the 790px desktop scene.
 */

const PRIVATE_PAGE = {
  title: "Lo que no le dije a nadie",
  paragraphs: [
    "Hoy renuncié. Nadie lo sabe todavía y me gusta que por una noche sea solo mío.",
    "Tengo miedo y también ganas. Mañana lo cuento; hoy lo escribo aquí, donde nadie más lo lee.",
    "Si sale mal, por lo menos lo intenté con las manos limpias.",
  ],
};

export default function VaultVignette() {
  return (
    <div
      role="img"
      aria-label="Ilustración: una página guardada en la bóveda aparece velada, se abre con tu huella y vuelve a velarse."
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
          {/* The private writing, under the veil until the seal is pressed. */}
          <div className="vault-veil flex flex-col gap-2 p-4 blur-xs md:gap-4 md:p-8">
            <p className="pr-8 text-sm font-semibold text-fg md:text-xl">{PRIVATE_PAGE.title}</p>
            <span className="h-px w-full bg-white/10" />
            {PRIVATE_PAGE.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-xs text-fg-secondary md:text-base">
                {paragraph}
              </p>
            ))}
          </div>

          <span className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-surface-4 ring-1 ring-white/10 md:top-6 md:right-6 md:size-8">
            <LockSimple aria-hidden="true" className="vault-locked size-3 text-fg-secondary md:size-4" />
            <LockSimpleOpen
              aria-hidden="true"
              className="vault-unlocked absolute size-3 text-accent opacity-0 md:size-4"
            />
          </span>
        </div>
      </div>

      {/* Fingerprint seal, centred on the visible part of the front page. It
          is pressed, sends out a ring and gives way while the page is open. */}
      <div className="absolute top-[60%] left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <span
          aria-hidden="true"
          className="vault-ring absolute size-24 rounded-full opacity-0 ring-1 ring-accent/60 md:size-40"
        />
        <span className="vault-seal relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute size-20 rounded-full ring-1 ring-accent/15 md:size-32"
          />
          <span className="relative flex size-14 items-center justify-center rounded-full bg-canvas ring-1 ring-accent/50 shadow-glow md:size-20">
            <Fingerprint aria-hidden="true" className="size-8 text-accent md:size-10" />
          </span>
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
