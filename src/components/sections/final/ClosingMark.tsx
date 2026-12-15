import type { CSSProperties } from "react";
import {
  DOTS,
  MARK_BOX,
  PAGE_LEFT,
  PAGE_RIGHT,
  SPARKLE_LEFT,
  SPARKLE_RIGHT,
  STAR,
} from "@/lib/brandMark";

/**
 * ClosingMark: the Stars Alike mark at illustration size, in fine lines, telling
 * the story of the app's own splash screen (StarsalikeSplash.kt): the pages open
 * from the spine, the star rises out of the book, the small lights come on and
 * the star catches the accent. It plays once, when the <Reveal> around it
 * arrives (globals.css section 1c, `data-mark`), and rests as the finished mark.
 *
 * The drawing ends exactly at the base of the book, so whatever comes next in
 * the layout is what the book stands on. Lines keep their thickness at any size;
 * set the height with an `h-*` class.
 */

const BOOK_BASE = 343;

const delay = (ms: number) => ({ "--light-delay": `${ms}ms` }) as CSSProperties;

export default function ClosingMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.width} ${BOOK_BASE - MARK_BOX.y}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
      className={className}
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        {[PAGE_LEFT, PAGE_RIGHT].map((page, side) =>
          page.map((d, index) => (
            <path
              key={d}
              d={d}
              data-mark={side === 0 ? "page-left" : "page-right"}
              style={delay(480 + index * 160)}
              // The front sheet is closed: give it the faintest body.
              fill={index === 1 ? "currentColor" : "none"}
              fillOpacity={0.05}
              vectorEffect="non-scaling-stroke"
            />
          )),
        )}
      </g>

      <g data-mark="star" style={delay(960)}>
        {/* Light comes from the star itself: brightest inside, fading outward. */}
        <path d={STAR} data-mark="glow" style={delay(1920)} className="fill-accent" stroke="none" />
        <path d={STAR} vectorEffect="non-scaling-stroke" />
      </g>

      {[SPARKLE_LEFT, SPARKLE_RIGHT].map((d, index) => (
        <path
          key={d}
          d={d}
          data-mark="light"
          style={delay(1600 + index * 160)}
          fill="currentColor"
          stroke="none"
        />
      ))}
      {DOTS.map((dot, index) => (
        <circle
          key={dot.cx}
          cx={dot.cx}
          cy={dot.cy}
          r={2}
          data-mark="light"
          style={delay(1680 + index * 160)}
          fill="currentColor"
          stroke="none"
        />
      ))}
    </svg>
  );
}
