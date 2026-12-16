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
 * keeps breathing, with a light that travels its links now and then. Horizontal from `lg`, vertical below it. No cards: rhythm
 * comes from the line, the numbered nodes and whitespace.
 *
 * Motion hooks (globals.css, 1b): `data-draw` grows the line from its origin,
 * `data-comet` rides its leading edge, `data-light` switches a mark on after
 * `--light-delay` (`spring` lands it with a spring), `data-ripple` rings out
 * from a mark as it lands, `data-link` draws a link and `data-link-pulse`
 * runs a light along it. All rest in their final state without JavaScript and with reduced motion.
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
const NODE_LIGHT_MS = [300, 900, 1500];
const STAR_LIGHT_MS = 2040;

const lightDelay = (ms: number) => ({ "--light-delay": `${ms}ms` }) as CSSProperties;

/**
 * The sky the last star grows into. Two layouts: `WIDE` spreads under the
 * three steps, right to left (from `lg`); `TALL` spreads to the right of the
 * line's foot (below `lg`). Positions are a percentage of the box's width and
 * px from its top, so the sky fills any container without scaling its stars.
 * `end` is where the line ends; each star is [x %, y px, tip px]; links join
 * `end` (-1) and stars by index, each from a star that is already lit.
 */
type Sky = {
  end: [number, number];
  stars: [number, number, number][];
  links: [number, number][];
};

const WIDE: Sky = {
  end: [100, 24],
  stars: [
    [96, 252, 11],
    [86, 330, 7],
    [99, 352, 5],
    [74, 278, 8],
    [78, 374, 5],
    [60, 342, 6],
    [63, 252, 4.5],
    [46, 292, 8],
    [38, 368, 5],
    [30, 264, 5],
    [17, 320, 6.5],
    [6, 368, 4.5],
  ],
  links: [
    [-1, 0],
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [3, 5],
    [3, 6],
    [5, 7],
    [7, 8],
    [7, 9],
    [9, 10],
    [10, 11],
  ],
};

const TALL: Sky = {
  end: [0, 24],
  stars: [
    [22, 100, 9],
    [48, 50, 7],
    [58, 136, 5],
    [80, 88, 6],
    [96, 142, 5],
  ],
  links: [
    [-1, 0],
    [0, 1],
    [0, 2],
    [1, 3],
    [3, 4],
  ],
};

/** Faint far stars behind the sky: [x %, y %, radius px]. */
const DUST: [number, number, number][] = [
  [4, 62, 0.8], [13, 88, 0.6], [17, 70, 1], [27, 94, 0.7], [30, 66, 0.6], [39, 80, 0.9],
  [50, 96, 0.7], [53, 64, 0.6], [64, 72, 1], [66, 95, 0.6], [76, 86, 0.8], [80, 62, 0.6],
  [88, 90, 0.7], [94, 58, 0.9],
];

/** The first link leaves as the end star lands; each later link waits a beat. */
const FIRST_LINK_MS = 2450;
const LINK_BEAT_MS = 520;
const LINK_DRAW_MS = 900;

/** When each link starts to draw: a beat after the link that lit its origin. */
function linkStarts(sky: Sky): number[] {
  const starts: number[] = [];
  sky.links.forEach(([from], index) => {
    const parent = sky.links.findIndex(([, to]) => to === from);
    starts[index] = parent < 0 ? FIRST_LINK_MS : starts[parent] + LINK_BEAT_MS;
  });
  return starts;
}

/** A four pointed star around the origin, as the app draws its stars. */
function sparkle(tip: number): string {
  const waist = tip * 0.22;
  return `M0 ${-tip}L${waist} ${-waist}L${tip} 0L${waist} ${waist}L0 ${tip}L${-waist} ${waist}L${-tip} 0L${-waist} ${-waist}Z`;
}

function LinkedStars({ sky, id, className }: { sky: Sky; id: string; className?: string }) {
  const point = (index: number) => (index < 0 ? sky.end : sky.stars[index]);
  const starts = linkStarts(sky);
  return (
    <svg aria-hidden="true" className={cx("pointer-events-none absolute overflow-visible text-accent", className)}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="currentColor" stopOpacity="0.4" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      {DUST.map(([x, y, radius], index) => (
        <circle
          key={index}
          data-light=""
          style={lightDelay(FIRST_LINK_MS + index * 140)}
          cx={`${x}%`}
          cy={`${y}%`}
          r={radius}
          className="fill-fg/40"
        />
      ))}

      {sky.links.map(([from, to], index) => {
        const [x1, y1] = point(from);
        const [x2, y2] = point(to);
        const ends = { x1: `${x1}%`, y1, x2: `${x2}%`, y2 };
        return (
          <g key={`${from}-${to}`} style={lightDelay(starts[index])} stroke="currentColor" strokeLinecap="round">
            <line data-link="" pathLength={1} strokeOpacity="0.32" strokeWidth="1" {...ends} />
            {/* The light that travels the link as it is drawn, and again later. */}
            <line data-link-pulse="" pathLength={1} strokeWidth="1.5" {...ends} />
          </g>
        );
      })}

      {sky.stars.map(([x, y, tip], index) => {
        const lands = starts[sky.links.findIndex(([, to]) => to === index)] + LINK_DRAW_MS - 320;
        return (
          <svg key={index} x={`${x}%`} y={y} className="overflow-visible">
            <g style={lightDelay(lands)}>
              <circle data-ripple="" r={tip * 1.1} fill="none" stroke="currentColor" strokeWidth="1" />
              <g data-light="spring" className="origin-center [transform-box:fill-box]">
                <g
                  data-star-breathe=""
                  className="origin-center [transform-box:fill-box]"
                  style={{ "--star-delay": `${(index * 1700) % 7000}ms` } as CSSProperties}
                >
                  <circle r={tip * 2.8} fill={`url(#${id})`} />
                  <path d={sparkle(tip)} fill="currentColor" />
                  <path d={sparkle(tip * 0.5)} className="fill-fg" fillOpacity="0.85" />
                </g>
              </g>
            </g>
          </svg>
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
            {/* Its tail, fading back along the line. */}
            <span className="absolute bottom-0 left-0 h-24 w-px bg-linear-to-t from-accent to-transparent lg:top-0 lg:right-0 lg:bottom-auto lg:left-auto lg:h-px lg:w-32 lg:bg-linear-to-l" />
            <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-fg shadow-comet lg:top-1/2 lg:right-0 lg:bottom-auto lg:left-auto lg:translate-x-1/2 lg:-translate-y-1/2" />
          </span>
        </span>

        {/* The stars it links to, further down. */}
        <LinkedStars sky={TALL} id="sky-glow-tall" className="bottom-0 left-6 h-40 w-[calc(100%-2rem)] lg:hidden" />
        <LinkedStars sky={WIDE} id="sky-glow-wide" className="top-0 left-0 hidden h-full w-[calc(100%-0.625rem)] lg:block" />

        {/* The star the light becomes, where the line ends. */}
        <span
          aria-hidden="true"
          className="absolute bottom-32 left-6 -translate-x-1/2 translate-y-1/2 lg:top-6 lg:right-0 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2"
        >
          <span style={lightDelay(STAR_LIGHT_MS)} className="relative block">
            <span data-ripple="" className="absolute inset-0 rounded-full ring-1 ring-accent" />
            <span data-light="spring" className="relative block rounded-full bg-canvas shadow-glow">
              <Sparkle weight="fill" className="size-6 text-accent" />
            </span>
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
