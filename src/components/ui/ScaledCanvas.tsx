"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "./cx";

/**
 * ScaledCanvas: lays out device-render content on a fixed design canvas
 * (for example the app's 1280 x 800 tablet or 360 x 760 phone layout) and
 * scales it uniformly to the width of its positioned parent, so every
 * mockup keeps the app's proportions at any frame size. Absolute positions
 * inside use design pixels.
 *
 *   <div className="absolute inset-0">
 *     <ScaledCanvas width={1280} height={800}>…app layout…</ScaledCanvas>
 *   </div>
 *
 * It fills its parent (`absolute inset-0`), measures once before paint and
 * again on resize, and stays hidden until it has a scale, so it never shows
 * a full size flash. Device renders only: page chrome never uses this.
 */
export default function ScaledCanvas({
  width,
  height,
  className,
  children,
}: {
  width: number;
  height: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      const measured = element.clientWidth;
      if (measured) setScale(measured / width);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={ref} className={cx("absolute inset-0", className)}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width,
          height,
          transform: `scale(${scale})`,
          visibility: scale ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
