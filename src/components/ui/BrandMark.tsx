import {
  DOTS,
  dotRadius,
  MARK_BOX,
  PAGE_LEFT,
  PAGE_RIGHT,
  SPARKLE_LEFT,
  SPARKLE_RIGHT,
  STAR,
  STROKE,
  STROKE_SPARKLE_LEFT,
  STROKE_SPARKLE_RIGHT,
} from "@/lib/brandMark";
import { cx } from "./cx";

/**
 * BrandMark: the real Stars Alike logo as inline SVG, drawn in `currentColor`
 * (the app keeps the finished mark white). Size it with `size-*` classes.
 * Hairline strokes disappear at icon sizes, so `weight` thickens every stroke
 * optically: use about 2.2 at 24 to 32px, 1.4 around 64px, 1 from 120px up.
 *
 *   <BrandMark className="size-7 text-fg" weight={2.2} />
 */
export function BrandMark({
  className,
  weight = 1,
  title,
}: {
  className?: string;
  weight?: number;
  title?: string;
}) {
  const main = STROKE * weight;

  return (
    <svg
      viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.width} ${MARK_BOX.height}`}
      fill="none"
      stroke="currentColor"
      className={cx("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g strokeLinecap="round" strokeLinejoin="round" strokeWidth={main}>
        {[...PAGE_LEFT, ...PAGE_RIGHT].map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit={4}>
        <path d={STAR} strokeWidth={main} />
        <path d={SPARKLE_LEFT} strokeWidth={STROKE_SPARKLE_LEFT * weight} />
        <path d={SPARKLE_RIGHT} strokeWidth={STROKE_SPARKLE_RIGHT * weight} />
      </g>
      {DOTS.map((dot) => (
        <circle
          key={dot.cx}
          cx={dot.cx}
          cy={dot.cy}
          r={dotRadius(dot, weight)}
          fill="currentColor"
          stroke="none"
        />
      ))}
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
      <BrandMark className="size-7" weight={2.2} />
      <span className="text-base font-semibold tracking-tight">Stars Alike</span>
    </span>
  );
}
