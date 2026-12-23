"use client";

import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { cx } from "@/components/ui/cx";

/**
 * HeroLive: the app itself over a hero device's capture. The capture is what
 * the page ships and paints first (it stays the LCP image); once the browser
 * is idle the coded screen loads and fades in over it, alive as in the app:
 * the sky twinkles, the bar's chevrons bob, the dot of the page being written
 * breathes. Both devices are on Inicio, as the
 * captures show them, so nothing moves when one takes the other's place.
 *
 * The swap must never be seen. So the render is not even fetched until the
 * device has finished rising (its code would stall the page mid entrance),
 * and it only fades in once it is whole: its covers decoded and the app's
 * typefaces loaded. Until then the capture stands.
 *
 * The skies animate only while the hero is on screen; the tablet's only from
 * `md`, where it is whole. Without JavaScript the captures stay.
 */

type Screen = ComponentType<{ active: boolean }>;
type Chrome = ComponentType<{ activeIndex: number }>;

const LOADERS = {
  tablet: () =>
    Promise.all([
      import("@/components/mockups/TabletScreens").then((m) => m.TabletHome as Screen),
      import("@/components/mockups/TabletChrome").then((m) => m.default as Chrome),
    ]),
  phone: () =>
    Promise.all([
      import("@/components/mockups/PhoneScreens").then((m) => m.PhoneHome as Screen),
      import("@/components/mockups/PhoneChrome").then((m) => m.default as Chrome),
    ]),
};

/** The section each screen lights in the rail or the bottom bar. */
const NAV = { tablet: 0, phone: 0 };

const SCOPE = { "--color-star": "#40E0D0" } as CSSProperties;

/** The longest the swap waits for covers or typefaces before going ahead. */
const READY_TIMEOUT = 5000;

/** Resolves when the device around `element` has finished its entrance. */
function entranceDone(element: Element): Promise<unknown> {
  const frame = element.closest(".animate-hero-rise-slow");
  const running = frame?.getAnimations?.() ?? [];
  return Promise.all(running.map((animation) => animation.finished.catch(() => undefined)));
}

/** Resolves when every CSS background image under `root` is decoded. */
function backgroundsDecoded(root: Element): Promise<unknown> {
  const urls = new Set<string>();
  for (const node of root.querySelectorAll("*")) {
    const value = getComputedStyle(node).backgroundImage;
    for (const match of value.matchAll(/url\(["']?([^"')]+)["']?\)/g)) urls.add(match[1]);
  }
  return Promise.all(
    [...urls].map((url) => {
      const image = new Image();
      image.src = url;
      return image.decode().catch(() => undefined);
    }),
  );
}

const nextFrame = () => new Promise((resolve) => window.requestAnimationFrame(resolve));

export default function HeroLive({ device }: { device: "tablet" | "phone" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [parts, setParts] = useState<[Screen, Chrome] | null>(null);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState(false);

  // Load the render once the device has risen and the page is idle, never in
  // the way of first paint or of the entrance.
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let cancelled = false;
    let idle: number | undefined;
    let timer = 0;
    const load = () =>
      LOADERS[device]()
        .then((loaded) => {
          if (!cancelled) setParts(loaded);
        })
        .catch(() => undefined);
    void entranceDone(element).then(() => {
      if (cancelled) return;
      idle = window.requestIdleCallback?.(load, { timeout: 2500 });
      if (idle === undefined) timer = window.setTimeout(load, 400);
    });
    return () => {
      cancelled = true;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, [device]);

  // Fade in only once the render is whole. It is in the page (transparent)
  // from here on, so its covers and typefaces are already being fetched.
  useEffect(() => {
    const element = ref.current;
    if (!parts || !element) return;
    let cancelled = false;
    const whole = nextFrame()
      .then(nextFrame)
      .then(() => Promise.all([backgroundsDecoded(element), document.fonts.ready]));
    const patience = new Promise((resolve) => window.setTimeout(resolve, READY_TIMEOUT));
    void Promise.race([whole, patience])
      .then(nextFrame)
      .then(() => {
        if (!cancelled) setShown(true);
      });
    return () => {
      cancelled = true;
    };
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
