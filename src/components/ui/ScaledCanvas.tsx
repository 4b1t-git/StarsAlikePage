import type { CSSProperties, ReactNode } from "react";
import { cx } from "./cx";

/**
 * ScaledCanvas: lays out device-render content on a fixed design canvas (the
 * app's own dp, such as a 960 x 600 tablet or a 411 x 923 phone) and scales
 * it uniformly to the width of its positioned parent, so every mockup keeps
 * the app's proportions at any frame size. Positions and font sizes inside
 * are written in design pixels, one per dp.
 *
 *   <div className="absolute inset-0">
 *     <ScaledCanvas width={960} height={600}>…app layout…</ScaledCanvas>
 *   </div>
 *
 * To change the canvas with the viewport, leave the props out and set the two
 * variables with responsive classes. The content is laid out again at the new
 * width, so text wraps as it would on that screen:
 *
 *   <ScaledCanvas className="[--canvas-width:404] [--canvas-height:700]
 *     md:[--canvas-width:720] md:[--canvas-height:620]">
 *
 * The scale is pure CSS (`.scaled-canvas` in globals.css), so renders are
 * complete without JavaScript and never flash at full size. Device renders
 * only: page chrome never uses this.
 */
export default function ScaledCanvas({
  width,
  height,
  className,
  children,
}: {
  width?: number;
  height?: number;
  className?: string;
  children: ReactNode;
}) {
  const size = {
    ...(width ? { "--canvas-width": width } : null),
    ...(height ? { "--canvas-height": height } : null),
  } as CSSProperties;

  return (
    <div className={cx("scaled-canvas absolute inset-0", className)} style={size}>
      <div className="scaled-canvas-plane">{children}</div>
    </div>
  );
}
