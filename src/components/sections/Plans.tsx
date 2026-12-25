import { Check } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import PlayStoreButton from "@/components/ui/PlayStoreButton";
import ProofLine, { PROOF_POINTS } from "@/components/ui/ProofLine";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import Starfield from "@/components/ui/Starfield";
import { fourPointStar } from "@/lib/star";
import { cx } from "@/components/ui/cx";

/**
 * Plans (S6 item 6): Gratis and Premium side by side, as an honest
 * comparison whose message is that writing is free. Two columns of equal
 * height across the page grid; Premium stands out through color and weight
 * only. From `lg` the
 * columns share four grid rows (subgrid), so both lists start at the same
 * height and the footers (the Play button and the plan note, then the two
 * reassurance lines) sit on the same lines. No prices anywhere: Google Play
 * shows them in the visitor's currency.
 */

const FREE = [
  "Cuadernos y páginas sin límite",
  "Editor por bloques",
  "Bóveda para 3 páginas por cuaderno",
  "Tema Cosmos y acento Turquesa",
  "Tipografía Editorial",
  "Papeles Grano y Liso",
  "Fotos por enlace",
  "3 cambios de fondo al día",
] as const;

const PREMIUM = [
  "Bóveda sin límite",
  "Exportar a PDF con su papel y su tipografía",
  "Fotos desde tu galería",
  "Notas de voz",
  "Tema Crema",
  "6 colores de acento más",
  "4 tipografías más",
  "4 texturas de papel más",
  "Cambios de fondo sin límite",
  "Más logros",
] as const;

const PREMIUM_REASSURANCE = ["Cancela cuando quieras", "El cobro lo gestiona Google Play"] as const;

/* Under the Play button: the two install facts from the hero's proof line
   (the first, "Gratis para escribir sin límite", is this column's own list). */
const FREE_REASSURANCE = PROOF_POINTS.slice(1);

/**
 * PremiumSky: what makes the Premium card the app's member card
 * (PremiumMemberCard.kt) rather than a surface of the page. Night sky with
 * its nebula (the `premium-card` background, globals.css), stars, the comet
 * with its gold head in the room the list leaves on the right, the seal
 * across from the wordmark and the double gold
 * rule. Decorative: everything here is hidden from assistive technology.
 */
function PremiumSky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Starfield seed={7031} count={64} gather="top" className="absolute inset-0" />

      <svg
        viewBox="0 0 320 200"
        className="absolute top-[38%] right-2 w-3/5 max-w-xs overflow-visible"
      >
        <defs>
          <linearGradient id="premium-comet-tail" gradientUnits="userSpaceOnUse" x1="70" y1="170" x2="262" y2="62">
            <stop offset="0" stopColor="#e5c07b" stopOpacity="0" />
            <stop offset="0.7" stopColor="#e5c07b" stopOpacity="0.5" />
            <stop offset="1" stopColor="#fff3d6" />
          </linearGradient>
          <radialGradient id="premium-comet-glow">
            <stop offset="0" stopColor="#fff3d6" stopOpacity="0.9" />
            <stop offset="0.3" stopColor="#e5c07b" stopOpacity="0.35" />
            <stop offset="1" stopColor="#e5c07b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M70 170 262 62" stroke="url(#premium-comet-tail)" strokeWidth="5" strokeLinecap="round" opacity="0.18" />
        <path d="M120 142 262 62" stroke="url(#premium-comet-tail)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {/* The head is its own element, over the tail's end (262, 62 of 320 x
          200). What breathes is the span around the drawing, never the
          drawing: an animated `<svg>` is restyled by the page on every frame,
          a span is moved by the compositor. */}
      <span className="absolute top-[38%] right-2 block aspect-320/200 w-3/5 max-w-xs">
        <span className="absolute top-[31%] left-[81.875%] block w-1/5 -translate-1/2">
          <span className="premium-comet-head block">
            <svg viewBox="-32 -32 64 64" className="block w-full overflow-visible">
              <circle r="26" fill="url(#premium-comet-glow)" />
              <path d="M-30 0H30M0 -22V22" stroke="#fff3d6" strokeWidth="0.75" strokeLinecap="round" opacity="0.7" />
              <path d={fourPointStar(0, 0, 7)} fill="#fff3d6" />
            </svg>
          </span>
        </span>
      </span>

      <span className="absolute top-5 right-5 block size-20 lg:top-7 lg:right-7">
        {/* The lettering turns as one layer; the star stays. The span turns,
            not the drawing: turning the `<svg>` itself made the page lay its
            text out again and repaint on every frame. */}
        <span className="premium-seal-text absolute inset-0 block">
          <svg viewBox="-38 -38 76 76" className="block size-full">
            <defs>
              <path id="premium-seal-ring" d="M0 -27a27 27 0 1 1 0 54a27 27 0 1 1 0 -54" />
            </defs>
            <text className="fill-premium-gold font-pixel" fontSize="10.5" letterSpacing="2.3">
              <textPath href="#premium-seal-ring">PREMIUM · STARSALIKE · PREMIUM · STARSALIKE ·</textPath>
            </text>
          </svg>
        </span>
        <svg viewBox="-38 -38 76 76" className="absolute inset-0">
          <circle r="17" className="fill-premium-gold/10 stroke-premium-gold/75" strokeWidth="1" />
          <path d={fourPointStar(0, 0, 11)} className="fill-premium-gold" />
        </svg>
      </span>

      {/* The double gold rule: the card's edge, and a hairline 8 inside it. */}
      <span className="absolute inset-0 rounded-3xl ring-1 ring-premium-gold/55 ring-inset" />
      <span className="absolute inset-2 rounded-2xl ring-1 ring-premium-gold/30 ring-inset" />
    </div>
  );
}

function Plan({
  name,
  stamp,
  tagline,
  items,
  featured = false,
  action,
  reassurance,
}: {
  name: string;
  /** The small line above the name: the card's wordmark on Premium. */
  stamp: string;
  tagline: string;
  items: readonly string[];
  featured?: boolean;
  /** The card's button. Premium has none: it is bought inside the app. */
  action?: ReactNode;
  reassurance: ReactNode;
}) {
  return (
    <article
      aria-labelledby={`plan-${name.toLowerCase()}`}
      className={cx(
        "flex flex-col rounded-3xl p-6 md:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0 lg:p-10",
        featured
          ? "premium-card device-render relative isolate overflow-hidden shadow-device"
          : "ring-1 ring-line",
      )}
    >
      {featured ? <PremiumSky /> : null}

      {/* Same structure in both cards, different material: Gratis is the
          page's own type on an outline; Premium is the app's member card. */}
      <header>
        <p
          aria-hidden="true"
          className={cx(
            "leading-7",
            featured
              ? "font-pixel text-lg tracking-[0.22em] text-premium-gold"
              : "font-mono text-xs tracking-widest text-fg-tertiary uppercase",
          )}
        >
          {stamp}
        </p>
        <h3
          id={`plan-${name.toLowerCase()}`}
          className={cx(
            "mt-6 text-4xl",
            featured ? "font-serif font-normal text-card-ivory" : "font-medium tracking-tight text-fg",
          )}
        >
          {name}
        </h3>
        <p className={cx("mt-2 text-base", featured ? "text-card-ivory/72" : "text-fg-tertiary")}>
          {tagline}
        </p>
        <div
          aria-hidden="true"
          className={cx(
            "mt-6 border-t",
            featured ? "border-dashed border-premium-gold/45" : "border-line",
          )}
        />
      </header>

      <ul className="mt-6 flex flex-col gap-4">
        {items.map((item) => (
          <li
            key={item}
            className={cx("flex items-start gap-3 text-base", featured ? "text-card-ivory" : "text-fg-secondary")}
          >
            {featured ? (
              <svg aria-hidden="true" viewBox="-8 -8 16 16" className="mt-1 size-4 shrink-0">
                <path d={fourPointStar(0, 0, 7)} className="fill-premium-gold" />
              </svg>
            ) : (
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-fg-tertiary" />
            )}
            {item}
          </li>
        ))}
      </ul>

      {/* Always present, so both cards keep the same four rows on wide
          screens and their last lines sit on one line. */}
      <div className={action ? "mt-10 flex items-center" : undefined}>{action}</div>
      <div className={action ? "mt-6" : "mt-10 lg:mt-6"}>{reassurance}</div>
    </article>
  );
}

export default function Plans() {
  return (
    <Section id="premium" labelledBy="premium-titulo">
      {/* One sentence per line: the promise, then what Premium adds. "lo
          hace" is held together, so a narrow screen breaks after the verb
          instead of stranding "lo". */}
      <SectionHeader
        titleId="premium-titulo"
        eyebrow="Planes"
        title={
          <>
            <span className="block">Escribir es gratis.</span>{" "}
            <span className="block">Premium lo{" "}hace más tuyo.</span>
          </>
        }
      />

      {/* The cards share the page grid, so their edges line up with the
          heading above and every other section. */}
      <Reveal className="mt-16 grid gap-6 md:mt-20 lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto_auto] lg:gap-x-8 lg:gap-y-0">
        <Plan
          name="Gratis"
          stamp="Sin costo"
          tagline="Lo esencial para escribir"
          items={FREE}
          action={<PlayStoreButton />}
          reassurance={<ProofLine points={FREE_REASSURANCE} />}
        />
        <Plan
          name="Premium"
          stamp="STARSALIKE"
          tagline="Todo lo de Gratis, y además"
          featured
          items={PREMIUM}
          reassurance={<ProofLine points={PREMIUM_REASSURANCE} />}
        />
      </Reveal>
    </Section>
  );
}
