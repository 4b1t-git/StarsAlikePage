import { fourPointStar } from "@/lib/star";
import { cx } from "./cx";

/**
 * BookConstellation: the brand mark read as a constellation. Ten stars trace
 * the open book and the star that rises from it, joined by hairlines. Purely
 * decorative imagery, drawn with the app's own star shape.
 *
 *   <BookConstellation className="w-full" />
 *   <BookConstellation missing={4} />   // one star is gone (404 page)
 *
 * Every star carries `data-star="1"` to `"10"` and a `data-star-light` layer
 * that rests unlit (globals.css, section 1c), over a dim white star. The FAQ
 * switches each one on while its question is open (sections/Faq.tsx). With
 * `missing`, the other stars shine in full white, so the empty place is what
 * stands out.
 */
const STARS = [
  { x: 166, y: 62, r: 22 },
  { x: 158, y: 190, r: 9 },
  { x: 110, y: 152, r: 7 },
  { x: 36, y: 140, r: 10 },
  { x: 42, y: 222, r: 7 },
  { x: 160, y: 270, r: 11 },
  { x: 280, y: 228, r: 7 },
  { x: 286, y: 146, r: 10 },
  { x: 208, y: 150, r: 7 },
  { x: 252, y: 44, r: 8 },
] as const;

/** How many stars the constellation has, numbered 1 to this. */
export const CONSTELLATION_STARS = STARS.length;

/** Pairs of star numbers: the book's outline, its spine, and the rise. */
const LINES = [
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 2],
  [2, 6],
  [1, 2],
] as const;

export default function BookConstellation({
  className,
  missing,
}: {
  className?: string;
  /** Number of a star that is not there: an empty ring marks its place. */
  missing?: number;
}) {
  const dim = missing === undefined;

  return (
    <svg
      // Cropped to the outermost stars, so the drawing aligns by its own edges.
      viewBox="26 36 270 245"
      fill="none"
      aria-hidden="true"
      className={cx("h-auto overflow-visible text-fg", className)}
    >
      <g stroke="currentColor" strokeOpacity={dim ? 0.16 : 0.28}>
        {LINES.map(([from, to]) => {
          const a = STARS[from - 1];
          const b = STARS[to - 1];
          // Stop short of each star so the points stay crisp.
          const length = Math.hypot(b.x - a.x, b.y - a.y);
          const ux = (b.x - a.x) / length;
          const uy = (b.y - a.y) / length;
          return (
            <line
              key={`${from}-${to}`}
              x1={Math.round((a.x + ux * (a.r + 6)) * 100) / 100}
              y1={Math.round((a.y + uy * (a.r + 6)) * 100) / 100}
              x2={Math.round((b.x - ux * (b.r + 6)) * 100) / 100}
              y2={Math.round((b.y - uy * (b.r + 6)) * 100) / 100}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </g>

      {STARS.map((star, index) => {
        const number = index + 1;
        if (number === missing) {
          return (
            <circle
              key={number}
              cx={star.x}
              cy={star.y}
              r={star.r + 4}
              className="stroke-accent"
              strokeDasharray="3 5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          );
        }
        const d = fourPointStar(star.x, star.y, star.r);
        return (
          <g key={number} data-star={number}>
            <path d={d} fill="currentColor" fillOpacity={dim ? 0.4 : 1} />
            <path d={d} data-star-light="" className="fill-accent" />
          </g>
        );
      })}
    </svg>
  );
}
