import type { CSSProperties, ReactNode } from "react";
import { Sparkle } from "@phosphor-icons/react/dist/ssr";
import Kbd from "@/components/ui/Kbd";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";

/**
 * How it works (S6 item 4). Three numbered steps on one hairline that draws
 * itself when the sequence enters the viewport and ends in a star, the "cielo"
 * of step three. Horizontal from `lg`, vertical below it. No cards: rhythm
 * comes from the line, the numbered nodes and whitespace.
 *
 * Motion hooks (globals.css, "T2" block): `data-draw` grows the line from its
 * origin, `data-light` switches a mark on after `--light-delay`. Both rest in
 * their final state without JavaScript and with reduced motion.
 */

type Step = { title: string; body: ReactNode };

const STEPS: Step[] = [
  {
    title: "Crea tu primer cuaderno",
    body: "Instala la app, inicia sesión con Google o con tu correo y escribe una línea. Con eso ya tienes tu primera página.",
  },
  {
    title: "Escribe y enlaza",
    body: (
      <>
        Organiza cuadernos y páginas a tu manera. Cuando una idea toca a otra,
        enlázalas con <Kbd>[[</Kbd>.
      </>
    ),
  },
  {
    title: "Mira crecer tu cielo",
    body: "Cada página nueva es una estrella más. Vuelve a ellas desde la constelación o desde tus etiquetas.",
  },
];

/** The line takes 1.8s to draw (after 240ms); nodes light as it reaches them. */
const NODE_LIGHT_MS = [360, 960, 1560];
const STAR_LIGHT_MS = 2040;

const lightDelay = (ms: number) => ({ "--light-delay": `${ms}ms` }) as CSSProperties;

export default function HowItWorks() {
  return (
    <Section id="como-funciona" labelledBy="como-funciona-titulo">
      <SectionHeader
        titleId="como-funciona-titulo"
        eyebrow="Cómo funciona"
        title="Tres pasos y ya estás escribiendo"
      />

      <Reveal className="relative mt-16 pb-16 md:mt-20 lg:pb-0">
        {/* The hairline: down the node column below lg, across from lg. */}
        <span
          aria-hidden="true"
          className="absolute top-6 bottom-2 left-6 w-px lg:right-2 lg:bottom-auto lg:h-px lg:w-auto"
        >
          <span
            data-draw=""
            className="block size-full origin-top bg-fg/20 lg:origin-left"
          />
        </span>

        {/* The star the line runs into. */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-6 -translate-x-1/2 lg:top-6 lg:right-0 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2"
        >
          <span data-light="" style={lightDelay(STAR_LIGHT_MS)} className="block">
            <Sparkle className="size-5 text-accent" />
          </span>
        </span>

        <ol className="relative grid gap-12 lg:grid-cols-3 lg:gap-8">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-6 lg:flex-col lg:gap-10">
              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-canvas font-mono text-sm font-medium text-fg tabular-nums ring-1 ring-line-strong">
                <span className="sr-only">Paso </span>
                {String(index + 1).padStart(2, "0")}
                <span
                  aria-hidden="true"
                  data-light=""
                  style={lightDelay(NODE_LIGHT_MS[index])}
                  className="absolute inset-0 rounded-full ring-1 ring-accent/60 shadow-glow"
                />
              </span>

              <div className="max-w-xl pt-2 lg:max-w-xs lg:pt-0 lg:pr-8">
                <h3 className="text-xl font-semibold tracking-tight text-fg md:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-base text-fg-secondary">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
