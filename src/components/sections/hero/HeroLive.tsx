"use client";

import {
  loadPhoneChrome,
  loadPhoneScreens,
  loadTabletChrome,
  loadTabletScreens,
} from "@/components/mockups/lazy";
import {
  startTransition,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cx } from "@/components/ui/cx";
import { accentOf, type AccentId, type ThemeId } from "@/components/sections/showcase/looks";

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
 * Once alive, both devices walk through the looks the app offers, together:
 * the seven accents and the two themes (Cosmos and Crema), one change every
 * few seconds. An accent melts into the next one, a slow even cross fade;
 * a theme spreads as the app's circle of light over the old frame
 * (ThemeReveal.kt), as in the personalization showcase. The walk only runs while the hero is on
 * screen and the tab is visible, and never with reduced motion.
 *
 * The skies animate only while the hero is on screen; the tablet's only from
 * `md`, where it is whole. Without JavaScript the captures stay.
 */

type Screen = ComponentType<{ active: boolean }>;
type Chrome = ComponentType<{ activeIndex: number }>;

const LOADERS = {
  tablet: () =>
    Promise.all([
      loadTabletScreens().then((m) => m.TabletHome as Screen),
      loadTabletChrome().then((m) => m.default as Chrome),
    ]),
  phone: () =>
    Promise.all([
      loadPhoneScreens().then((m) => m.PhoneHome as Screen),
      loadPhoneChrome().then((m) => m.default as Chrome),
    ]),
};

/** The section each screen lights in the rail or the bottom bar. */
const NAV = { tablet: 0, phone: 0 };

/* ── The walk through the app's looks ───────────────────────────────────── */

type HeroLook = { theme: ThemeId; accent: AccentId };

/** Every accent once and each theme twice; it starts where the captures are. */
const LOOKS: readonly HeroLook[] = [
  { theme: "cosmos", accent: "turquoise" },
  { theme: "cosmos", accent: "lavender" },
  { theme: "cosmos", accent: "solar" },
  { theme: "cream", accent: "solar" },
  { theme: "cream", accent: "rose" },
  { theme: "cream", accent: "ice" },
  { theme: "cosmos", accent: "ice" },
  { theme: "cosmos", accent: "aurora" },
  { theme: "cosmos", accent: "coral" },
];

/** How long a look rests before the next one. */
const DWELL_MS = 4800;
/** How long the outgoing look stays mounted, a little past its animation. */
const LEAVE_MS = { fade: 1700, reveal: 900 };
/* An accent here is not the answer to a tap, as in the app and the showcase
   (520ms, front loaded: three quarters of it in the first 180ms). Nobody
   asked for this change, so it takes its time: `hero-look-fade`. */
const LEAVE_CLASS = { fade: "hero-look-fade", reveal: "showcase-reveal-out" };

const lookAt = (step: number) => LOOKS[step % LOOKS.length];

/* One clock for both devices, so they change in the same frame. It ticks
   while at least one device is alive and on screen. */
let step = 0;
let runners = 0;
let ticker = 0;
const listeners = new Set<() => void>();
const currentStep = () => step;
function runWalk() {
  runners += 1;
  if (runners === 1) {
    ticker = window.setInterval(() => {
      if (document.hidden) return;
      step += 1;
      for (const listener of listeners) listener();
    }, DWELL_MS);
  }
  return () => {
    runners -= 1;
    if (runners === 0) window.clearInterval(ticker);
  };
}

/** The app's breathe cycle (BreatheTokens.CYCLE_MS), which every card reads. */
const BREATHE_MS = 11000;

/** Scopes one look (theme class and accent variable) to a layer. */
function LookLayer({ look, className, children }: { look: HeroLook; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // A layer mounted in the middle of the walk joins the breathe cycle where
  // the page's clock is, so a border light never starts over with a look.
  useLayoutEffect(() => {
    ref.current?.style.setProperty("--breathe-at", `${-Math.round(performance.now() % BREATHE_MS)}ms`);
  }, []);
  return (
    <div
      ref={ref}
      className={cx("accent-scope absolute inset-0", look.theme === "cream" ? "mockup-cream" : "mockup-cosmos", className)}
      style={{ "--color-star": accentOf(look.accent).color } as CSSProperties}
    >
      {children}
    </div>
  );
}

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
    const schedule = () =>
      void entranceDone(element).then(() => {
        if (cancelled) return;
        idle = window.requestIdleCallback?.(load, { timeout: 2500 });
        if (idle === undefined) timer = window.setTimeout(load, 400);
      });
    // Below `md` the hero shows the phone alone: the tablet's render is not
    // fetched, built or decoded unless the window grows to show it.
    const wide = window.matchMedia("(min-width: 48rem)");
    const whenWide = () => {
      if (!wide.matches) return;
      wide.removeEventListener("change", whenWide);
      schedule();
    };
    if (device === "phone" || wide.matches) schedule();
    else wide.addEventListener("change", whenWide);
    return () => {
      cancelled = true;
      wide.removeEventListener("change", whenWide);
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

  // The walk through the looks: this device follows the shared clock, and
  // keeps the look it is leaving mounted until its animation has run.
  const [at, setAt] = useState(currentStep);
  const [settled, setSettled] = useState(currentStep);
  const [armed, setArmed] = useState(currentStep);
  const look = lookAt(at);
  const leaving = at !== settled && at > 0 ? lookAt(at - 1) : null;
  const kind = leaving && leaving.theme !== look.theme ? "reveal" : "fade";

  // Follow the clock only while this device is seen (below `md` the tablet
  // is not). The step arrives as a transition: building the old frame's copy
  // is a whole screen of work, and React does it in slices between frames
  // instead of holding one up. Both devices commit in the same transition.
  useEffect(() => {
    if (!shown || !active) return;
    const follow = () => startTransition(() => setAt(step));
    follow();
    listeners.add(follow);
    const stop = runWalk();
    return () => {
      listeners.delete(follow);
      stop();
    };
  }, [shown, active]);

  // A change runs in two beats. First the layers are put in place, the old
  // frame on top and unchanged, so mounting them is never seen. Two frames
  // later the old frame starts to leave, with nothing left to build.
  useEffect(() => {
    if (at === armed) return;
    let frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(() => setArmed(at));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [at, armed]);

  useEffect(() => {
    if (at === settled || at !== armed) return;
    const timer = window.setTimeout(() => setSettled(at), LEAVE_MS[kind]);
    return () => window.clearTimeout(timer);
  }, [at, armed, settled, kind]);

  const [Screen, Chrome] = parts ?? [];
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cx(
        "absolute inset-0 isolate transition-opacity duration-1000 ease-fluid",
        shown ? "opacity-100" : "opacity-0",
      )}
    >
      {Screen && Chrome ? (
        <>
          {/* The old frame, bars included, under which the new look is
              already whole: it fades away, or the new theme opens through it. */}
          {leaving ? (
            <LookLayer key={`out-${at}`} look={leaving} className={cx("z-40", armed === at && LEAVE_CLASS[kind])}>
              <Screen active={false} />
              <Chrome activeIndex={NAV[device]} />
            </LookLayer>
          ) : null}
          {/* Keyed by theme, so a new theme mounts fresh (its sky reads the
              new ink); an accent only restyles it. */}
          <LookLayer key={look.theme} look={look} className="z-10">
            <Screen active={active} />
          </LookLayer>
          <LookLayer look={look} className="z-30">
            <Chrome activeIndex={NAV[device]} />
          </LookLayer>
        </>
      ) : null}
    </div>
  );
}
