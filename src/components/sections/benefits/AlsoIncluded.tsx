import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import { cx } from "@/components/ui/cx";

/**
 * AlsoIncluded: the closing row of Funciones. Four features that get a name
 * and a drawn icon instead of a scene. Each icon is its own small drawing
 * (56 x 56, 1.5 strokes, the accent on the one part that moves) and runs its
 * own slow loop once the row has been revealed (globals.css, "También
 * incluye"). The markup below is the resting state: complete without
 * JavaScript and under reduced motion.
 *
 * Every part that moves is its own layer (`Part`: a span holding its own
 * drawing), stacked on the others. A shape animated inside a drawing is
 * repainted by the page on every frame; a layer that only turns, slides or
 * fades is moved by the compositor and costs the page nothing. The box is
 * 56 px, one unit of the drawing per pixel, so the keyframes read in the
 * drawing's own coordinates.
 */

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Icon({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="also-icon relative block size-14 text-fg-secondary">
      {children}
    </span>
  );
}

/** One layer of an icon: a drawing of its own, named when it moves. */
function Part({
  part,
  className,
  fill = "none",
  cap = "round",
  children,
}: {
  part?: string;
  className?: string;
  fill?: string;
  cap?: "round" | "butt";
  children: ReactNode;
}) {
  return (
    <span data-part={part} className="absolute inset-0 block">
      <svg viewBox="0 0 56 56" className={cx("block size-full overflow-visible", className)}>
        <g {...STROKE} fill={fill} strokeLinecap={cap}>
          {children}
        </g>
      </svg>
    </span>
  );
}

/**
 * Focus mode: the ring fills as the hand goes round, then the timer rings.
 * The fill is two half rings, each turning into view behind the half of the
 * box it is allowed to show in: the first sweeps the right half from twelve
 * to six, the second the left half from six back to twelve.
 */
function FocusIcon() {
  return (
    <Icon>
      <span data-part="timer" className="absolute inset-0 block">
        <Part>
          <path d="M24 7h8M28 7v5" />
          <circle cx="28" cy="30" r="18" className="text-line-strong" />
          <circle cx="28" cy="30" r="1.5" fill="currentColor" stroke="none" />
        </Part>
        <span data-part="timer-arc" className="absolute inset-0 block">
          <span className="also-half-right absolute inset-0 block">
            <Part part="timer-arc-a" className="text-accent" cap="butt">
              <path d="M28 12A18 18 0 0 0 28 48" />
            </Part>
          </span>
          <span className="also-half-left absolute inset-0 block">
            <Part part="timer-arc-b" className="text-accent" cap="butt">
              <path d="M28 48A18 18 0 0 0 28 12" />
            </Part>
          </span>
        </span>
        <Part part="timer-hand">
          <path d="M28 30V18" />
        </Part>
      </span>
    </Icon>
  );
}

/** The home screen widget: two lines get written, the arrow offers to go on. */
function WidgetIcon() {
  return (
    <Icon>
      <Part>
        <rect x="6" y="12" width="44" height="32" rx="8" />
        <path d="M14 20h10" className="text-fg-tertiary" />
      </Part>
      <Part part="widget-line-1">
        <path d="M14 28h26" />
      </Part>
      <Part part="widget-line-2">
        <path d="M14 34h18" />
      </Part>
      {/* The caret travels and blinks: two layers, one motion each. */}
      <span data-part="widget-caret" className="absolute inset-0 block">
        <Part part="widget-caret-blink" className="text-accent">
          <path d="M15.5 25.5v5" />
        </Part>
      </span>
      <Part part="widget-arrow" className="text-accent">
        <path d="M36 20h6m-2.5-2.5L42 20l-2.5 2.5" />
      </Part>
    </Icon>
  );
}

const TAG = "M21 18h21a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H21a4 4 0 0 1-2.8-1.2l-7-7a2.5 2.5 0 0 1 0-3.6l7-7A4 4 0 0 1 21 18Z";

/** Tags: two more fan out from behind the first, hinged on the eyelet. */
function TagsIcon() {
  return (
    <Icon>
      <Part part="tag-back-a" className="text-fg-tertiary" fill="var(--color-canvas)">
        <path d={TAG} />
      </Part>
      <Part part="tag-back-b" className="text-fg-tertiary" fill="var(--color-canvas)">
        <path d={TAG} />
      </Part>
      <Part fill="var(--color-canvas)">
        <path d={TAG} />
      </Part>
      <Part part="tag-eyelet" className="text-accent">
        <circle cx="19" cy="28" r="2" fill="currentColor" stroke="none" />
      </Part>
    </Icon>
  );
}

/* The app's eight point star (DashboardScreen.kt): inner radius 0.36 of the
   outer. Centre (28, 24), outer 8. */
const STAR = Array.from({ length: 16 }, (_, index) => {
  const radius = index % 2 === 0 ? 8 : 8 * 0.36;
  const angle = (Math.PI / 8) * index - Math.PI / 2;
  return `${(28 + radius * Math.cos(angle)).toFixed(2)},${(24 + radius * Math.sin(angle)).toFixed(2)}`;
}).join(" ");

const RAYS = [180, 225, 270, 315, 360]
  .map((degrees) => {
    const angle = (degrees * Math.PI) / 180;
    const point = (radius: number) =>
      `${(28 + radius * Math.cos(angle)).toFixed(2)} ${(24 + radius * Math.sin(angle)).toFixed(2)}`;
    return `M${point(18)}L${point(21)}`;
  })
  .join("");

/** Achievements: a medal whose star lands with a spring and throws light. */
function AchievementsIcon() {
  return (
    <Icon>
      <Part>
        <path d="M22.5 36.8 18.5 50l5.5-3 3.5-8.4M33.5 36.8l4 13.2-5.5-3-3.5-8.4" />
        <circle cx="28" cy="24" r="14" fill="var(--color-canvas)" />
      </Part>
      <Part part="medal-ripple" className="text-accent">
        <circle cx="28" cy="24" r="14" />
      </Part>
      <Part part="medal-rays" className="text-accent">
        <path d={RAYS} />
      </Part>
      <Part part="medal-star" className="text-accent">
        <polygon points={STAR} fill="currentColor" stroke="none" />
      </Part>
    </Icon>
  );
}

const ITEMS = [
  { label: "Modo enfoque con Pomodoro", icon: <FocusIcon /> },
  { label: "Widget Continuar escribiendo", icon: <WidgetIcon /> },
  { label: "Etiquetas", icon: <TagsIcon /> },
  { label: "Logros", icon: <AchievementsIcon /> },
] as const;

export default function AlsoIncluded() {
  return (
    <Reveal className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-12 lg:items-center lg:gap-x-12 xl:gap-x-16">
      <h3 className="text-base font-semibold text-fg lg:col-span-4 lg:text-xl lg:tracking-tight">
        También incluye
      </h3>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:col-span-8">
        {ITEMS.map(({ label, icon }) => (
          <li key={label} className="flex flex-col gap-4">
            {icon}
            <span className="text-base font-medium text-balance text-fg">{label}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
