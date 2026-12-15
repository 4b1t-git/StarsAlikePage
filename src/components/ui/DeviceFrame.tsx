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
  /** Screen aspect ratio as `width / height`, e.g. "1920 / 1088". */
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
 * TabletFrame: refined landscape tablet bezel for real screenshots or coded
 * mockups. Bezel and radii follow the nested radius rule at every size
 * (outer 16/24/32px minus an 8/12/16px bezel gives a 8/12/16px screen), picked
 * by a container query on the frame's own width, so it looks right from a
 * 320px card to a 1100px hero.
 *
 *   <TabletFrame aspect="1920 / 1088" className="w-full">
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
          "relative rounded-2xl bg-surface-1 p-2 ring-1 ring-white/10 inset-shadow-bezel",
          "@lg:rounded-3xl @lg:p-3 @3xl:rounded-4xl @3xl:p-4",
          DEPTH_SHADOW[depth],
        )}
      >
        <span
          aria-hidden="true"
          className="absolute top-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-canvas ring-1 ring-white/10 @lg:top-1 @3xl:size-2"
        />
        <div
          className={cx(
            DEVICE_RENDER_CLASS,
            "relative isolate overflow-hidden rounded-lg bg-canvas @lg:rounded-xl @3xl:rounded-2xl",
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
 * from 240px a 32px body (24px screen).
 *
 *   <PhoneFrame aspect="600 / 1168" className="w-64">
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
            className="absolute top-[1.4%] left-1/2 z-10 aspect-square w-[3.2%] -translate-x-1/2 rounded-full bg-canvas ring-1 ring-white/10"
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
