"use client";

import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { cx } from "@/components/ui/cx";

/**
 * HeroLive: the app itself over a hero device's capture. The capture is what
 * the page ships and paints first (it stays the LCP image); once the browser
 * is idle the coded screen loads and fades in over it, alive as in the app:
 * the sky twinkles, the bar's chevrons bob, the dot of the page being written
 * breathes. The tablet is the open notebook, the phone is Inicio, both as the
 * captures show them, so nothing moves when one takes the other's place.
 *
 * The skies animate only while the hero is on screen; the tablet's only from
 * `md`, where it is whole. Without JavaScript the captures stay.
 */

type Screen = ComponentType<{ active: boolean }>;
type Chrome = ComponentType<{ activeIndex: number }>;

const LOADERS = {
  tablet: () =>
    Promise.all([
      import("@/components/mockups/TabletScreens").then((m) => m.TabletNotebook as Screen),
      import("@/components/mockups/TabletChrome").then((m) => m.default as Chrome),
    ]),
  phone: () =>
    Promise.all([
      import("@/components/mockups/PhoneScreens").then((m) => m.PhoneHome as Screen),
      import("@/components/mockups/PhoneChrome").then((m) => m.default as Chrome),
    ]),
};

/** The section each screen lights in the rail or the bottom bar. */
const NAV = { tablet: 1, phone: 0 };

const SCOPE = { "--color-star": "#40E0D0" } as CSSProperties;

export default function HeroLive({ device }: { device: "tablet" | "phone" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [parts, setParts] = useState<[Screen, Chrome] | null>(null);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState(false);

  // Load the render once the page has settled, never in the way of first paint.
  useEffect(() => {
    let cancelled = false;
    const load = () =>
      LOADERS[device]()
        .then((loaded) => {
          if (!cancelled) setParts(loaded);
        })
        .catch(() => undefined);
    const idle = window.requestIdleCallback?.(load, { timeout: 2500 });
    const timer = idle === undefined ? window.setTimeout(load, 1200) : 0;
    return () => {
      cancelled = true;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, [device]);

  // Fade in a frame after it is in the page, so the transition has a start.
  useEffect(() => {
    if (!parts) return;
    const frame = window.requestAnimationFrame(() => setShown(true));
    return () => window.cancelAnimationFrame(frame);
  }, [parts]);

  // The sky moves only while the hero is in view (and the tablet is whole).
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const wide = window.matchMedia("(min-width: 48rem)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => setActive(visible && !still.matches && (device === "phone" || wide.matches));
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    wide.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      wide.removeEventListener("change", sync);
    };
  }, [device]);

  const [Screen, Chrome] = parts ?? [];
  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={SCOPE}
      className={cx(
        "accent-scope mockup-cosmos absolute inset-0 transition-opacity duration-1000 ease-fluid",
        shown ? "opacity-100" : "opacity-0",
      )}
    >
      {Screen && Chrome ? (
        <>
          <Screen active={active} />
          <Chrome activeIndex={NAV[device]} />
        </>
      ) : null}
    </div>
  );
}
