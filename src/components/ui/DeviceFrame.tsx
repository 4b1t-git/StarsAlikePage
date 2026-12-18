import type { CSSProperties, ReactNode } from "react";
import { cx } from "./cx";

/**
 * Class that scopes the app's own typefaces (Fraunces, Inter, VT323), Crema
 * theme and accent variables to a device render. Both frames apply it to their
 * screen; add it yourself only if you render an app mockup outside a frame.
 */
export const DEVICE_RENDER_CLASS = "device-render";

type Depth = "base" | "front";

type FrameProps = {
  children: ReactNode;
  /** Sizing and placement of the device (width, position). The frame adapts
   *  its bezel and radii to whatever width it is given. */
  className?: string;
  /** Screen aspect ratio as `width / height`, e.g. "1920 / 1200". A CSS variable
   *  works too ("var(--screen)") when a scene changes its crop with the viewport. */
  aspect: string;
  /** "front" casts the stronger shadow, for a device overlapping another. */
  depth?: Depth;
  /** Extra classes for the screen, e.g. `mockup-cream` or an accent scope. */
  screenClassName?: string;
  screenStyle?: CSSProperties;
};

const DEPTH_SHADOW: Record<Depth, string> = {
  base: "shadow-device",
  front: "shadow-device-front",
};

/**
 * TabletFrame: a landscape tablet in the proportions of a large 16:10 slate
 * (a Galaxy Tab S9+ is the reference): a thin graphite rim, an even black
 * glass bezel about 2% of the width, tight corners, the camera in the long
 * edge on top and the power and volume keys on the same edge, to the left.
 *
 * Rim, bezel and radii step with the frame's own width (container query), on
 * the nested radius rule: body 12/16/24px, bezel 4/8/12px, screen 8/8/12px.
 *
 *   <TabletFrame aspect="1280 / 800" className="w-full">
 *     <Image src={…} alt="…" fill sizes="…" />
 *   </TabletFrame>
 *
 * Children fill the screen (position them `absolute inset-0` or use `fill`).
 */
export function TabletFrame({
  children,
  className,
  aspect,
  depth = "base",
  screenClassName,
  screenStyle,
}: FrameProps) {
  return (
    <div className={cx("@container", className)}>
      <div
        className={cx(
          "relative rounded-xl bg-canvas p-1 ring-2 ring-surface-4 inset-shadow-bezel",
          "@lg:rounded-2xl @lg:p-2 @3xl:rounded-3xl @3xl:p-3",
          DEPTH_SHADOW[depth],
        )}
      >
        {/* Power and volume, on the top edge as the tablet is held sideways. */}
        <span
          aria-hidden="true"
          className="absolute -top-1 left-[9%] h-0.5 w-[3.5%] rounded-full bg-surface-4"
        />
        <span
          aria-hidden="true"
          className="absolute -top-1 left-[14%] h-0.5 w-[7%] rounded-full bg-surface-4"
        />
        <span
          aria-hidden="true"
          className="absolute top-px left-1/2 size-0.5 -translate-x-1/2 rounded-full bg-surface-3 @lg:top-0.5 @lg:size-1 @3xl:top-1"
        />
        <div
          className={cx(
            DEVICE_RENDER_CLASS,
            "relative isolate overflow-hidden rounded-lg bg-canvas @3xl:rounded-xl",
            screenClassName,
          )}
          style={{ aspectRatio: aspect, ...screenStyle }}
        >
          {children}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] ring-1 ring-white/5 ring-inset"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * PhoneFrame: refined phone bezel with side keys and a punch hole camera.
 * Nested radii adapt to the frame's width: under 160px a 16px body with a 4px
 * bezel (12px screen), from 160px a 24px body with an 8px bezel (16px screen),
 * from 240px a 32px body (24px screen). The camera sits on the line of the
 * status bar, where the captures leave room for it.
 *
 *   <PhoneFrame aspect="1080 / 2424" className="w-64">
 *     <Image src={…} alt="…" fill sizes="256px" />
 *   </PhoneFrame>
 */
export function PhoneFrame({
  children,
  className,
  aspect,
  depth = "front",
  screenClassName,
  screenStyle,
}: FrameProps) {
  return (
    <div className={cx("@container", className)}>
      <div
        className={cx(
          "relative rounded-2xl bg-surface-1 p-1 ring-1 ring-white/10 inset-shadow-bezel",
          "@min-[160px]:rounded-3xl @min-[160px]:p-2 @min-[240px]:rounded-4xl",
          DEPTH_SHADOW[depth],
        )}
      >
        <span
          aria-hidden="true"
          className="absolute top-[17%] -right-0.5 h-[9%] w-0.5 rounded-full bg-surface-4"
        />
        <span
          aria-hidden="true"
          className="absolute top-[29%] -right-0.5 h-[5%] w-0.5 rounded-full bg-surface-4"
        />
        <div
          className={cx(
            DEVICE_RENDER_CLASS,
            "relative isolate overflow-hidden rounded-xl bg-canvas @min-[160px]:rounded-2xl @min-[240px]:rounded-3xl",
            screenClassName,
          )}
          style={{ aspectRatio: aspect, ...screenStyle }}
        >
          {children}
          <span
            aria-hidden="true"
            className="absolute top-[2.1%] left-1/2 z-10 aspect-square w-[3.6%] -translate-x-1/2 rounded-full bg-canvas ring-1 ring-white/10"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] ring-1 ring-white/5 ring-inset"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * AppIcon: one of the app's own icons (Material, 24 unit grid) inside a coded
 * render. Pass the path data; each mockup keeps the paths it draws. Page chrome
 * uses Phosphor instead.
 */
export function AppIcon({
  d,
  size,
  className,
}: {
  d: string;
  /** Side in design pixels, the app's dp. */
  size: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={cx("block shrink-0", className)}
    >
      <path d={d} />
    </svg>
  );
}

const WIFI =
  "M12.01 21.49L23.64 7c-.45-.34-4.93-4-11.64-4C5.28 3 .81 6.66.36 7l11.63 14.49.01.01.01-.01z";
const BATTERY =
  "M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z";

/**
 * SystemBars: the status bar (9:41) and the gesture handle that every capture
 * shows, for coded screens, so they read as the same device. Positions are the
 * captures' own, in dp: place it inside the ScaledCanvas of the screen.
 */
export function SystemBars({ device }: { device: "tablet" | "phone" }) {
  const phone = device === "phone";
  return (
    <div aria-hidden="true" className="absolute inset-0 leading-none text-mockup-ink">
      <div
        className={cx(
          "absolute inset-x-0 flex items-center justify-between",
          phone ? "top-[19px] pr-[26px] pl-[16px]" : "top-[4px] pr-[26px] pl-[16px]",
        )}
      >
        <span className="text-[14px] font-medium tracking-[0.01em]">9:41</span>
        <span className="flex items-center gap-[2px]">
          <AppIcon d={WIFI} size={15} />
          <AppIcon d={BATTERY} size={14} />
        </span>
      </div>
      <span
        className={cx(
          "absolute left-1/2 h-[4px] -translate-x-1/2 rounded-full bg-current",
          phone ? "bottom-[10px] w-[108px]" : "bottom-[14px] w-[220px]",
        )}
      />
    </div>
  );
}
