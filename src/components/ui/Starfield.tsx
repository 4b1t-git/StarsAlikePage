import type { CSSProperties } from "react";
import { cx } from "./cx";

type Star = { x: number; y: number; r: number; opacity: number; twinkle: number | null };

/** Where the stars of a sky gather: in a band through the middle, thinning
 * toward both edges, or near the top, thinning downward and gone from the
 * lowest 30%. */
type Gather = "middle" | "top";

/** Deterministic pseudo random numbers in [0, 1) (mulberry32): server and
 * client markup match, and a sky looks the same on every build. */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sky(seed: number, count: number, gather: Gather): Star[] {
  const random = seeded(seed);
  return Array.from({ length: count }, (_, index) => {
    const bright = random() > 0.86;
    return {
      x: Math.round(random() * 10000) / 100,
      y:
        gather === "top"
          ? Math.round(Math.pow(random(), 1.35) * 7000) / 100
          : // Two draws averaged: stars gather in the middle band and thin
            // out toward the top and bottom, so the field has no visible edge.
            Math.round((random() + random()) * 5000) / 100,
      r: bright ? 1.1 : 0.5 + Math.round(random() * 40) / 100,
      opacity: bright ? 0.7 : 0.18 + Math.round(random() * 30) / 100,
      twinkle: index % 6 === 0 ? Math.round(random() * 5000) : null,
    };
  });
}

/**
 * Starfield: a sparse, static sky, drawn as imagery around a calm moment (the
 * hero, the final call to action, the 404 page): hairline dots, a few brighter
 * ones, one in six twinkling. Never a page background.
 *
 *   <Starfield seed={8} className="absolute inset-0" />
 *   <Starfield seed={20260214} count={72} gather="top" className="…" />
 *
 * Positions are percentages and sizes are pixels, so stars keep their size at
 * every width. To keep them from sitting behind a drawing or a line of text,
 * give that element `bg-canvas`: on a black page it hides the sky, not itself.
 */
export default function Starfield({
  seed,
  count = 64,
  gather = "middle",
  className,
}: {
  seed: number;
  count?: number;
  gather?: Gather;
  className?: string;
}) {
  const stars = sky(seed, count, gather);
  // The still stars are one drawing. A star that twinkles is its own element,
  // so its opacity is animated by the compositor alone: inside the drawing it
  // would repaint part of a sky sized layer on every frame.
  return (
    <div aria-hidden="true" className={cx("pointer-events-none size-full text-fg", className)}>
      <svg className="absolute inset-0 size-full">
        {stars.map((star, index) =>
          star.twinkle === null ? (
            <circle
              key={index}
              cx={`${star.x}%`}
              cy={`${star.y}%`}
              r={star.r}
              fill="currentColor"
              opacity={star.opacity}
            />
          ) : null,
        )}
      </svg>
      {stars.map((star, index) =>
        star.twinkle === null ? null : (
          <span
            key={index}
            className="absolute -translate-1/2 animate-star-twinkle rounded-full bg-current"
            style={
              {
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.r * 2,
                height: star.r * 2,
                opacity: star.opacity,
                "--star-opacity": star.opacity,
                animationDelay: `${star.twinkle}ms`,
              } as CSSProperties
            }
          />
        ),
      )}
    </div>
  );
}
