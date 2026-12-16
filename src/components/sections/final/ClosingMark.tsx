import { useId, type CSSProperties } from "react";
import {
  DOTS,
  DOT_RADIUS_INKED,
  FACE_SOFTEN,
  INK_STROKE,
  MARK_BOX,
  PAGE_BLOCKS,
  PAGE_FACES,
  SPARKLE_INKED_STROKE,
  SPARKLES_INKED,
  sparkleTransform,
  STAR,
  STAR_DEPTH_STEPS,
  STAR_RISE,
} from "@/lib/brandMark";

/**
 * ClosingMark: the inked Stars Alike mark at illustration size, built the way
 * the app's intro builds it (StarsalikeSplash.kt): a pen lays the ink from the
 * first stroke. The pages are drawn out from the spine and fill in, the star
 * rises out of the book, both sides climbing from the point above the spine,
 * then takes its solid side, the small lights land, and the star's face
 * catches the accent. It plays once, when the <Reveal> around it arrives
 * (globals.css 1c, `data-ink`), and rests as the finished mark.
 *
 * The ink is a mask over `currentColor`, so the faces are real cut outs. The
 * drawing ends at the base of the book, so whatever comes next in the layout
 * is what the book stands on. Set the height with an `h-*` class.
 */

const BOOK_BASE = 348;
const BOX = { ...MARK_BOX, height: BOOK_BASE - MARK_BOX.y };

const delay = (ms: number) => ({ "--light-delay": `${ms}ms` }) as CSSProperties;

/** When each part starts, in ms after the reveal. */
const AT = { pages: 300, pageFill: 1250, star: 1100, starFill: 1950, depth: 2150, lights: 2500, glow: 2700 };

export default function ClosingMark({ className }: { className?: string }) {
  const mask = useId();

  return (
    <svg viewBox={`${BOX.x} ${BOX.y} ${BOX.width} ${BOX.height}`} aria-hidden="true" className={className}>
      <mask id={mask} maskUnits="userSpaceOnUse" {...BOX}>
        <g stroke="#fff" strokeWidth={INK_STROKE} strokeLinejoin="round" strokeLinecap="round">
          {/* The pen: every contour drawn out from the spine. */}
          <g fill="none">
            {[...PAGE_BLOCKS, ...PAGE_FACES].map((d, index) => (
              <path key={d} d={d} pathLength={1} data-ink="stroke" style={delay(AT.pages + (index > 1 ? 180 : 0))} />
            ))}
            {STAR_RISE.map((d) => (
              <path key={d} d={d} pathLength={1} data-ink="stroke" style={delay(AT.star)} />
            ))}
          </g>
          {/* The ink that fills each shape once its line is down. */}
          <g fill="#fff">
            {[...PAGE_BLOCKS, ...PAGE_FACES].map((d) => (
              <path key={d} d={d} data-ink="fill" style={delay(AT.pageFill)} />
            ))}
            <path d={STAR} data-ink="fill" style={delay(AT.starFill)} />
            {/* The star's solid side, let down from behind its face. */}
            {STAR_DEPTH_STEPS.map((depth) => (
              <path
                key={depth}
                d={STAR}
                data-ink="depth"
                style={{ ...delay(AT.depth), "--ink-depth": `${depth}px` } as CSSProperties}
              />
            ))}
          </g>
        </g>
        <g fill="#000" stroke="#000" strokeWidth={FACE_SOFTEN} strokeLinejoin="round">
          {PAGE_FACES.map((d) => (
            <path key={d} d={d} />
          ))}
          <path d={STAR} />
        </g>
        <g fill="#fff" stroke="#fff" strokeWidth={SPARKLE_INKED_STROKE} strokeLinejoin="round">
          {SPARKLES_INKED.map((sparkle, index) => (
            <g key={sparkle.d} transform={sparkleTransform(sparkle)}>
              <path
                d={sparkle.d}
                data-light="spring"
                className="origin-center [transform-box:fill-box]"
                style={delay(AT.lights + index * 140)}
              />
            </g>
          ))}
          {DOTS.map((dot, index) => (
            <circle
              key={dot.cx}
              cx={dot.cx}
              cy={dot.cy}
              r={DOT_RADIUS_INKED}
              stroke="none"
              data-light="spring"
              className="origin-center [transform-box:fill-box]"
              style={delay(AT.lights + 280 + index * 140)}
            />
          ))}
        </g>
      </mask>

      {/* Light comes from the star itself, held inside its face. */}
      <path d={STAR} data-mark="glow" style={delay(AT.glow)} className="fill-accent" />
      <rect {...BOX} fill="currentColor" mask={`url(#${mask})`} />
    </svg>
  );
}
