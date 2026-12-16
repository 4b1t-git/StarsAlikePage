import type { CSSProperties, ReactNode } from "react";
import { Sparkle } from "@phosphor-icons/react/dist/ssr";
import LinkButtonHint from "@/components/ui/LinkButtonHint";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { cx } from "@/components/ui/cx";

/**
 * How it works (S6 item 4). Three numbered steps on one hairline that tells
 * the product's story as it enters the viewport: a point of light runs the
 * line, each numbered node lights as it passes, and where the line ends the
 * light becomes a star, the "cielo" of step three. That star then links to
 * others further down, one line at a time, into a small constellation that
 * keeps breathing. Horizontal from `lg`, vertical below it. No cards: rhythm
 * comes from the line, the numbered nodes and whitespace.
 *
 * Motion hooks (globals.css, 1b): `data-draw` grows the line from its origin,
 * `data-comet` rides its leading edge, `data-light` switches a mark on after
 * `--light-delay`, `data-link` draws a link after `--light-delay`. All rest
 * in their final state without JavaScript and with reduced motion.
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
        enlázalas con el botón <LinkButtonHint />.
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

/**
 * The stars the last one links to. Two layouts on the same four stars: `wide`
 * hangs under the line's right end (from `lg`), `tall` spreads to the right of
 * the line's foot (below `lg`). `end` is where the line ends, in the box's own
 * units; each star is [x, y, tip]; links join `end` (-1) and stars by index.
 */
type Sky = {
  width: number;
  height: number;
  end: [number, number];
  stars: [number, number, number][];
};

const WIDE: Sky = {
  width: 320,
  height: 384,
  end: [310, 24],
  stars: [
    [296, 268, 9],
    [198, 312, 6.5],
    [250, 362, 5],
    [96, 284, 5],
  ],
};

const TALL: Sky = {
  width: 288,
  height: 152,
  end: [24, 24],
  stars: [
    [86, 98, 8],
    [164, 52, 6],
    [188, 132, 5],
    [258, 84, 5],
  ],
};

/** [from, to, when the link starts to draw]; a star lights as its link lands. */
const LINKS: [number, number, number][] = [
  [-1, 0, 2500],
  [0, 1, 3300],
  [0, 2, 3500],
  [1, 3, 4100],
];
const LINK_DRAW_MS = 900;

/** A four pointed star around (x, y), as the app draws its stars. */
function sparkle(x: number, y: number, tip: number): string {
  const waist = tip * 0.24;
  return `M${x} ${y - tip}L${x + waist} ${y - waist}L${x + tip} ${y}L${x + waist} ${y + waist}L${x} ${y + tip}L${x - waist} ${y + waist}L${x - tip} ${y}L${x - waist} ${y - waist}Z`;
}

function LinkedStars({ sky, className }: { sky: Sky; className?: string }) {
  const point = (index: number) => (index < 0 ? sky.end : sky.stars[index]);
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${sky.width} ${sky.height}`}
      width={sky.width}
      height={sky.height}
      className={cx("pointer-events-none absolute text-accent", className)}
    >
      {LINKS.map(([from, to, start]) => {
        const [x1, y1] = point(from);
        const [x2, y2] = point(to);
        return (
          <line
            key={`${from}-${to}`}
            data-link=""
            pathLength={1}
            style={lightDelay(start)}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeLinecap="round"
          />
        );
      })}
      {sky.stars.map(([x, y, tip], index) => {
        const lands = LINKS.find(([, to]) => to === index)![2] + LINK_DRAW_MS - 250;
        return (
          <g
            key={index}
            data-light=""
            style={{ ...lightDelay(lands), transformOrigin: `${x}px ${y}px` }}
          >
            <path
              data-star-breathe=""
              d={sparkle(x, y, tip)}
              fill="currentColor"
              fillOpacity={index === 0 ? 0.95 : 0.7}
              style={{ transformOrigin: `${x}px ${y}px`, "--star-delay": `${index * 1300}ms` } as CSSProperties}
            />
          </g>
        );
      })}
    </svg>
  );
}

export default function HowItWorks() {
  return (
    <Section id="como-funciona" labelledBy="como-funciona-titulo">
      <SectionHeader
        titleId="como-funciona-titulo"
        eyebrow="Cómo funciona"
        title="Tres pasos y ya estás escribiendo"
      />

      <Reveal className="relative mt-16 pb-40 md:mt-20 lg:pb-48">
        {/* The hairline: down the node column below lg, across from lg. */}
        <span
          aria-hidden="true"
          className="absolute top-6 bottom-32 left-6 w-px lg:right-2 lg:bottom-auto lg:h-px lg:w-auto"
        >
          <span data-draw="" className="block size-full origin-top bg-fg/20 lg:origin-left" />
          {/* The light that runs the line, on its leading edge. */}
          <span data-comet="" className="absolute inset-0">
            <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent shadow-glow lg:top-1/2 lg:right-0 lg:bottom-auto lg:left-auto lg:translate-x-1/2 lg:-translate-y-1/2" />
          </span>
        </span>

        {/* The stars it links to, further down. */}
        <LinkedStars sky={TALL} className="bottom-0 left-0 lg:hidden" />
        <LinkedStars sky={WIDE} className="top-0 right-0 hidden lg:block" />

        {/* The star the light becomes, where the line ends. */}
        <span
          aria-hidden="true"
          className="absolute bottom-32 left-6 -translate-x-1/2 translate-y-1/2 lg:top-6 lg:right-0 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2"
        >
          <span data-light="" style={lightDelay(STAR_LIGHT_MS)} className="block rounded-full bg-canvas">
            <Sparkle weight="fill" className="size-5 text-accent" />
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
