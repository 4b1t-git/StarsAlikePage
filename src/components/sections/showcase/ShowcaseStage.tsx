"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
  type TouchEvent,
} from "react";
import { cx } from "@/components/ui/cx";
import { PhoneFrame, TabletFrame } from "@/components/ui/DeviceFrame";
import { TABLET_STARS } from "@/components/mockups/canvas";
import { asset } from "@/lib/assets";
import ShowcaseControls, { StepButton } from "./ShowcaseControls";
import {
  DEFAULT_LOOK,
  SCREENS,
  accentOf,
  screenIndex,
  themeOf,
  type Look,
  type ScreenId,
} from "./looks";

/**
 * ShowcaseStage: the personalization centerpiece (S8). A tablet and a phone
 * render the real app screens; the dock under them changes the screen, the
 * surface theme and the accent. Everything is local to this component: the
 * accent and theme are CSS variables and classes on the device layers only,
 * so the page chrome keeps its Turquesa accent. No global events.
 *
 * Motion, the app's own (globals.css, "Showcase layer motion"). Each device
 * shows a live layer and, during a change, the outgoing one. A section change
 * slides as DashboardScreen.kt slides it: the phone sideways, the tablet up
 * or down, a full screen of travel. A theme change is ThemeReveal.kt: the new
 * theme spreads as a circle of light over the old frame. An accent change
 * cross fades. Transform, opacity and mask only; with reduced motion changes
 * are instant. The rail and the phone's bottom bar sit above the layers and
 * stay put, as in the app.
 *
 * Cost. The app renders and their code load only when the stage is about
 * 800px from the viewport; the frames reserve their aspect ratio, so nothing
 * shifts. One starfield animates at a time (the tablet's, or the phone's
 * when the tablet is hidden below `md`); outgoing layers draw a still frame.
 * Without JavaScript each device shows a still poster of its Inicio render.
 *
 * Canvases. The tablet screens share one 1280 × 800 dp canvas (a Galaxy Tab
 * S9+ held sideways), so the rail and the sky never jump between screens;
 * the phone screens use the captures' 411 × 923 dp (src/components/mockups).
 */

const TabletHome = dynamic(() => import("@/components/mockups/TabletScreens").then((m) => m.TabletHome), { ssr: false });
const TabletLibrary = dynamic(() => import("@/components/mockups/LibraryScreens").then((m) => m.TabletLibrary), {
  ssr: false,
});
const ConstellationMockup = dynamic(() => import("@/components/ConstellationMockup"), { ssr: false });
const TabletChrome = dynamic(() => import("@/components/mockups/TabletChrome"), { ssr: false });
const PhoneHome = dynamic(() => import("@/components/mockups/PhoneScreens").then((m) => m.PhoneHome), { ssr: false });
const PhoneLibrary = dynamic(() => import("@/components/mockups/LibraryScreens").then((m) => m.PhoneLibrary), {
  ssr: false,
});
const PhoneConstellation = dynamic(() => import("@/components/mockups/PhoneConstellation"), { ssr: false });
const PhoneChrome = dynamic(() => import("@/components/mockups/PhoneChrome"), { ssr: false });

/** Warm every render's chunk once the stage is near, so no click waits. */
const preloadRenders = () =>
  Promise.all([
    import("@/components/mockups/TabletScreens"),
    import("@/components/ConstellationMockup"),
    import("@/components/mockups/TabletChrome"),
    import("@/components/mockups/PhoneScreens"),
    import("@/components/mockups/PhoneConstellation"),
    import("@/components/mockups/PhoneChrome"),
  ]).catch(() => undefined);

const TABLET_POSTER = asset("/mockups/showcase-tablet-poster.webp");
const PHONE_POSTER = asset("/mockups/showcase-phone-poster.webp");

/** How long the outgoing layer stays mounted, a little past its animation. */
const LAYER_MS: Record<ChangeKind, number> = { next: 460, prev: 460, fade: 560, reveal: 900 };
const SWIPE_MIN_PX = 48;

type ChangeKind = "next" | "prev" | "fade" | "reveal";
type Change = { id: number; from: Look; kind: ChangeKind };

const ENTER_CLASS: Record<ChangeKind, string> = {
  next: "showcase-enter-next",
  prev: "showcase-enter-prev",
  fade: "",
  reveal: "",
};
const LEAVE_CLASS: Record<ChangeKind, string> = {
  next: "showcase-leave-next",
  prev: "showcase-leave-prev",
  fade: "showcase-fade-out",
  reveal: "showcase-reveal-out",
};

/* ── Environment hooks ─────────────────────────────────────────────────── */

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True once the element has come within `margin` of the viewport. */
function useNear(ref: React.RefObject<HTMLElement | null>, margin: string): boolean {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || near) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: `${margin} 0px` },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, margin, near]);
  return near;
}

/* ── Layers ────────────────────────────────────────────────────────────── */

/** Scopes one look (theme class and accent variable) to a device layer. */
function LookScope({
  look,
  className,
  children,
}: {
  look: Look;
  className?: string;
  children: ReactNode;
}) {
  const style = { "--color-star": accentOf(look.accent).color } as CSSProperties;
  return (
    <div
      className={cx(
        "accent-scope absolute inset-0",
        look.theme === "cream" ? "mockup-cream" : "mockup-cosmos",
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
}

function TabletRender({ screen, active }: { screen: ScreenId; active: boolean }) {
  if (screen === "cuaderno") return <TabletLibrary active={active} />;
  if (screen === "constelacion") return <ConstellationMockup active={active} starCount={TABLET_STARS} wide />;
  return <TabletHome active={active} />;
}

function PhoneRender({ screen, active }: { screen: ScreenId; active: boolean }) {
  if (screen === "cuaderno") return <PhoneLibrary active={active} />;
  if (screen === "constelacion") return <PhoneConstellation active={active} />;
  return <PhoneHome active={active} />;
}

/**
 * The live layer plus, during a change, the outgoing one. The live layer is
 * keyed by screen and theme, so a theme change mounts it fresh under the
 * fading old one (its starfield then reads the new ink); an accent change
 * only restyles it.
 */
function Layers({
  look,
  change,
  render,
  chrome,
  axis,
}: {
  look: Look;
  change: Change | null;
  /** The way this device slides its sections: a phone sideways, a tablet up. */
  axis: "x" | "y";
  render: (look: Look, live: boolean) => ReactNode;
  chrome: ReactNode;
}) {
  return (
    <>
      {change ? (
        <LookScope
          key={`out-${change.id}`}
          look={change.from}
          className={cx(
            LEAVE_CLASS[change.kind],
            `showcase-axis-${axis}`,
            // A look change covers the whole screen, bars included, as the
            // app's snapshot of the old frame does.
            change.kind === "fade" || change.kind === "reveal" ? "z-40" : "z-0",
          )}
        >
          {render(change.from, false)}
          {change.kind === "fade" || change.kind === "reveal" ? chrome : null}
        </LookScope>
      ) : null}
      <LookScope
        key={`${look.screen}-${look.theme}`}
        look={look}
        className={cx("z-10", `showcase-axis-${axis}`, change ? ENTER_CLASS[change.kind] : "")}
      >
        {render(look, true)}
      </LookScope>
      <LookScope look={look} className="z-30">
        {chrome}
      </LookScope>
    </>
  );
}

/* ── Stage ─────────────────────────────────────────────────────────────── */

export default function ShowcaseStage({ note }: { note?: ReactNode }) {
  const [look, setLook] = useState<Look>(DEFAULT_LOOK);
  const [change, setChange] = useState<Change | null>(null);
  const changeCount = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const near = useNear(stageRef, "800px");
  const wide = useMediaQuery("(min-width: 48rem)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (near) void preloadRenders();
  }, [near]);

  // Drop the outgoing layer once its animation has run.
  useEffect(() => {
    if (!change) return;
    const timer = window.setTimeout(
      () => setChange((current) => (current?.id === change.id ? null : current)),
      LAYER_MS[change.kind],
    );
    return () => window.clearTimeout(timer);
  }, [change]);

  function apply(next: Look, kind?: ChangeKind) {
    if (next.screen === look.screen && next.theme === look.theme && next.accent === look.accent) return;
    if (near && !reducedMotion) {
      const direction =
        kind ??
        (next.screen === look.screen
          ? next.theme === look.theme
            ? "fade"
            : "reveal"
          : screenIndex(next.screen) > screenIndex(look.screen)
            ? "next"
            : "prev");
      changeCount.current += 1;
      setChange({ id: changeCount.current, from: look, kind: direction });
    }
    setLook(next);
  }

  function step(delta: 1 | -1) {
    const index = (screenIndex(look.screen) + delta + SCREENS.length) % SCREENS.length;
    apply({ ...look, screen: SCREENS[index].id }, delta > 0 ? "next" : "prev");
  }

  function onTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function onTouchEnd(event: TouchEvent) {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    // Horizontal intent only, so vertical page scrolling is never hijacked.
    if (Math.abs(dx) >= SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  }

  const screen = SCREENS[screenIndex(look.screen)];
  const screenLabel = screen.label;
  const description = `Vista previa de Stars Alike: pantalla ${screenLabel}, tema ${themeOf(look.theme).label}, acento ${accentOf(look.accent).name}.`;

  const tabletLive = near && wide;
  const phoneLive = near;

  return (
    <div>
      <div className="relative">
        <div
          ref={stageRef}
          role="img"
          aria-label={description}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="touch-pan-y select-none"
        >
          <div
            inert
            className="grid justify-items-center md:grid-cols-[minmax(0,1600fr)_minmax(0,470fr)] md:items-end md:gap-6 lg:gap-8"
          >
            <TabletFrame aspect="1280 / 800" className="hidden w-full md:block">
              {tabletLive ? (
                <Layers
                  look={look}
                  change={change}
                  render={(layerLook, live) => <TabletRender screen={layerLook.screen} active={live} />}
                  chrome={<TabletChrome activeIndex={screen.nav} />}
                  axis="y"
                />
              ) : null}
              <Poster src={TABLET_POSTER} sizes="(min-width: 1280px) 900px, 70vw" />
            </TabletFrame>

            <PhoneFrame aspect="1080 / 2424" className="w-60 sm:w-64 md:w-full">
              {phoneLive ? (
                <Layers
                  look={look}
                  change={change}
                  render={(layerLook, live) => <PhoneRender screen={layerLook.screen} active={live} />}
                  chrome={<PhoneChrome activeIndex={screen.nav} plus={look.screen === "cuaderno" ? "notebook" : "note"} />}
                  axis="x"
                />
              ) : null}
              <Poster src={PHONE_POSTER} sizes="(min-width: 768px) 260px, 256px" />
            </PhoneFrame>
          </div>
        </div>

        {/* Below md the phone stands alone with room at its sides: the arrows
            flank it there. From md they live in the dock. */}
        <StepButton
          delta={-1}
          onStep={step}
          className="showcase-step absolute top-1/2 right-[calc(50%+132px)] -translate-y-1/2 bg-surface-1 ring-1 ring-line inset-shadow-glass sm:right-[calc(50%+144px)] md:hidden"
        />
        <StepButton
          delta={1}
          onStep={step}
          className="showcase-step absolute top-1/2 left-[calc(50%+132px)] -translate-y-1/2 bg-surface-1 ring-1 ring-line inset-shadow-glass sm:left-[calc(50%+144px)] md:hidden"
        />
      </div>

      <div className="mt-10 md:mt-12">
        <ShowcaseControls
          look={look}
          onScreen={(id) => apply({ ...look, screen: id })}
          onStep={step}
          onTheme={(theme) => apply({ ...look, theme })}
          onAccent={(accent) => apply({ ...look, accent })}
        >
          {note}
        </ShowcaseControls>
      </div>
    </div>
  );
}

/** Still render shown only without JavaScript. */
function Poster({ src, sizes }: { src: string; sizes: string }) {
  return (
    <noscript>
      <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
    </noscript>
  );
}
