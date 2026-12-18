import { useId } from "react";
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
} from "@/lib/brandMark";
import { cx } from "./cx";

/**
 * BrandMark: the Stars Alike logo as inline SVG, inked as the app's launcher
 * icon draws it: each shape is one ink silhouette with its face cut out, and
 * the star shows its solid side. Drawn in `currentColor`; the faces are real
 * cut outs (a mask), so the mark sits on any background. Size it with
 * `size-*` classes.
 *
 *   <BrandMark className="size-7 text-fg" />
 */
export function BrandMark({ className, title }: { className?: string; title?: string }) {
  const mask = useId();

  return (
    <svg
      viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.width} ${MARK_BOX.height}`}
      className={cx("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <mask id={mask} maskUnits="userSpaceOnUse" {...MARK_BOX}>
        <g fill="#fff" stroke="#fff" strokeWidth={INK_STROKE} strokeLinejoin="round">
          {[...PAGE_BLOCKS, ...PAGE_FACES].map((d) => (
            <path key={d} d={d} />
          ))}
          {[0, ...STAR_DEPTH_STEPS].map((depth) => (
            <path key={depth} d={STAR} transform={`translate(0 ${depth})`} />
          ))}
        </g>
        <g fill="#000" stroke="#000" strokeWidth={FACE_SOFTEN} strokeLinejoin="round">
          {PAGE_FACES.map((d) => (
            <path key={d} d={d} />
          ))}
          <path d={STAR} />
        </g>
        <g fill="#fff" stroke="#fff" strokeWidth={SPARKLE_INKED_STROKE} strokeLinejoin="round">
          {SPARKLES_INKED.map((sparkle) => (
            <path key={sparkle.d} d={sparkle.d} transform={sparkleTransform(sparkle)} />
          ))}
        </g>
        {DOTS.map((dot) => (
          <circle key={dot.cx} cx={dot.cx} cy={dot.cy} r={DOT_RADIUS_INKED} fill="#fff" />
        ))}
      </mask>
      <rect {...MARK_BOX} fill="currentColor" mask={`url(#${mask})`} />
    </svg>
  );
}

/**
 * BrandLogo: mark plus the `Stars Alike` wordmark in Geist (never italic).
 * Decorative by default; give the surrounding link its accessible name.
 */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2 text-fg", className)}>
      <BrandMark className="size-7" />
      <span className="text-base font-semibold tracking-tight">Stars Alike</span>
    </span>
  );
}
