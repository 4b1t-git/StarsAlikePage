import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

/**
 * AlsoIncluded: the closing row of Funciones. Four features that get a name
 * and a drawn icon instead of a scene. Each icon is its own small drawing
 * (56 x 56, 1.5 strokes, the accent on the one part that moves) and runs its
 * own slow loop once the row has been revealed (globals.css, "También
 * incluye"). The markup below is the resting state: complete without
 * JavaScript and under reduced motion.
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
    <svg
      aria-hidden="true"
      viewBox="0 0 56 56"
      className="also-icon size-14 overflow-visible text-fg-secondary"
    >
      {children}
    </svg>
  );
}

/** Focus mode: the ring fills as the hand goes round, then the timer rings. */
function FocusIcon() {
  return (
    <Icon>
      <g data-part="timer" {...STROKE}>
        <path d="M24 7h8M28 7v5" />
        <circle cx="28" cy="30" r="18" className="text-line-strong" />
        <circle
          data-part="timer-arc"
          cx="28"
          cy="30"
          r="18"
          pathLength={1}
          strokeDasharray={1}
          transform="rotate(-90 28 30)"
          className="text-accent"
        />
        <path data-part="timer-hand" d="M28 30V18" />
        <circle cx="28" cy="30" r="1.5" fill="currentColor" stroke="none" />
      </g>
    </Icon>
  );
}

/** The home screen widget: two lines get written, the arrow offers to go on. */
function WidgetIcon() {
  return (
    <Icon>
      <g {...STROKE}>
        <rect x="6" y="12" width="44" height="32" rx="8" />
        <path d="M14 20h10" className="text-fg-tertiary" />
        <path data-part="widget-line-1" d="M14 28h26" />
        <path data-part="widget-line-2" d="M14 34h18" />
        <path data-part="widget-caret" d="M15.5 25.5v5" className="text-accent" />
        <path data-part="widget-arrow" d="M36 20h6m-2.5-2.5L42 20l-2.5 2.5" className="text-accent" />
      </g>
    </Icon>
  );
}

const TAG = "M21 18h21a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H21a4 4 0 0 1-2.8-1.2l-7-7a2.5 2.5 0 0 1 0-3.6l7-7A4 4 0 0 1 21 18Z";

/** Tags: two more fan out from behind the first, hinged on the eyelet. */
function TagsIcon() {
  return (
    <Icon>
      <g {...STROKE} fill="var(--color-canvas)">
        <path data-part="tag-back-a" d={TAG} className="text-fg-tertiary" />
        <path data-part="tag-back-b" d={TAG} className="text-fg-tertiary" />
        <path d={TAG} />
        <circle
          data-part="tag-eyelet"
          cx="19"
          cy="28"
          r="2"
          fill="currentColor"
          stroke="none"
          className="text-accent"
        />
      </g>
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
      <g {...STROKE}>
        <path d="M22.5 36.8 18.5 50l5.5-3 3.5-8.4M33.5 36.8l4 13.2-5.5-3-3.5-8.4" />
        <circle cx="28" cy="24" r="14" fill="var(--color-canvas)" />
        <circle data-part="medal-ripple" cx="28" cy="24" r="14" className="text-accent" />
        <path data-part="medal-rays" d={RAYS} className="text-accent" />
        <polygon
          data-part="medal-star"
          points={STAR}
          fill="currentColor"
          stroke="none"
          className="text-accent"
        />
      </g>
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
