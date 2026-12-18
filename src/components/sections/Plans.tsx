import { Check, Feather, Sparkle } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import PlayStoreButton from "@/components/ui/PlayStoreButton";
import ProofLine, { PROOF_POINTS } from "@/components/ui/ProofLine";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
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

const PREMIUM_REASSURANCE = ["Cancela cuando quieras", "Pago seguro con Google Play"] as const;

/* Under the Play button: the two install facts from the hero's proof line
   (the first, "Gratis para escribir sin límite", is this column's own list). */
const FREE_REASSURANCE = PROOF_POINTS.slice(1);

function Plan({
  name,
  icon,
  items,
  featured = false,
  action,
  reassurance,
}: {
  name: string;
  icon: ReactNode;
  items: readonly string[];
  featured?: boolean;
  action: ReactNode;
  reassurance: ReactNode;
}) {
  return (
    <article
      aria-labelledby={`plan-${name.toLowerCase()}`}
      className={cx(
        "flex flex-col rounded-3xl p-6 md:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0 lg:p-10",
        featured
          ? "bg-surface-1 ring-1 ring-accent/30 shadow-device inset-shadow-glass"
          : "ring-1 ring-line",
      )}
    >
      <header className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cx(
            "flex size-10 shrink-0 items-center justify-center rounded-full",
            featured ? "bg-accent/10 text-accent ring-1 ring-accent/30" : "bg-surface-2 text-fg-secondary ring-1 ring-line",
          )}
        >
          {icon}
        </span>
        <h3
          id={`plan-${name.toLowerCase()}`}
          className={cx("text-2xl tracking-tight text-fg", featured ? "font-semibold" : "font-medium")}
        >
          {name}
        </h3>
      </header>

      <ul className="mt-8 flex flex-col gap-4">
        {items.map((item) => (
          <li
            key={item}
            className={cx("flex items-start gap-3 text-base", featured ? "text-fg" : "text-fg-secondary")}
          >
            <Check
              aria-hidden="true"
              weight={featured ? "bold" : "regular"}
              className={cx("mt-1 size-4 shrink-0", featured ? "text-accent" : "text-fg-tertiary")}
            />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-10 flex items-center">{action}</div>
      <div className="mt-6">{reassurance}</div>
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
          icon={<Feather className="size-5" />}
          items={FREE}
          action={<PlayStoreButton />}
          reassurance={<ProofLine points={FREE_REASSURANCE} />}
        />
        <Plan
          name="Premium"
          featured
          icon={<Sparkle className="size-5" />}
          items={PREMIUM}
          action={
            <p className="text-sm text-fg-secondary">
              Elige plan mensual, trimestral, anual o un pago único para siempre. Google Play muestra el
              precio en tu moneda.
            </p>
          }
          reassurance={<ProofLine points={PREMIUM_REASSURANCE} />}
        />
      </Reveal>
    </Section>
  );
}
