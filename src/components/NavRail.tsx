import { AppIcon } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { cx } from "@/components/ui/cx";
import { DEMO_ACCOUNT } from "@/lib/demoContent";

/**
 * The tablet navigation rail (DashboardScreen.kt): the account's monogram, the
 * four sections as stars on one hairline (Inicio, Cuadernos, Constelación, Tu
 * historia) and Ajustes under a short divider. It sits above a screen on its
 * own canvas and stays put while the screen changes, as in the app.
 *
 *   <NavRail activeIndex={1} />                          // a 1280 x 800 screen
 *   <NavRail activeIndex={2} width={960} height={600} /> // a small tablet
 *   <NavRail activeIndex={1} height={600} inCanvas />    // inside a canvas
 *
 * `inCanvas` draws it in the dp of a ScaledCanvas it already sits in (whose
 * width may change with the breakpoint) instead of on a canvas of its own.
 *
 * The app spreads the sections over the height it has, so their positions
 * follow from the height of the canvas. Checked against the tablet captures.
 */

/** Centre of the rail, in dp from the left edge. */
const RAIL_X = 32;
const ROW = 56;
/** The sections live between the monogram and the divider. */
const BODY_TOP = 132;
const BODY_BOTTOM = 120.5;

const SETTINGS =
  "M19.43 12.98c.04-.32.07-.64.07-.98c0-.34-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.09-.16-.26-.25-.44-.25c-.06 0-.12.01-.17.03l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.06-.02-.12-.03-.18-.03c-.17 0-.34.09-.43.25l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98c0 .33.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.09.16.26.25.44.25c.06 0 .12-.01.17-.03l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.06.02.12.03.18.03c.17 0 .34-.09.43-.25l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM17.45 11.27c.04.31.05.52.05.73c0 .21-.02.43-.05.73l-.14 1.13l.89.7l1.08.84l-.7 1.21l-1.27-.51l-1.04-.42l-.9.68c-.43.32-.84.56-1.25.73l-1.06.43l-.16 1.13l-.2 1.35h-1.4l-.19-1.35l-.16-1.13l-1.06-.43c-.43-.18-.83-.41-1.23-.71l-.91-.7l-1.06.43l-1.27.51l-.7-1.21l1.08-.84l.89-.7l-.14-1.13c-.03-.31-.05-.54-.05-.74s.02-.43.05-.73l.14-1.13l-.89-.7l-1.08-.84l.7-1.21l1.27.51l1.04.42l.9-.68c.43-.32.84-.56 1.25-.73l1.06-.43l.16-1.13l.2-1.35h1.39l.19 1.35l.16 1.13l1.06.43c.43.18.83.41 1.23.71l.91.7l1.06-.43l1.27-.51l.7 1.21l-1.07.85l-.89.7l.14 1.13zM12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4s4-1.79 4-4s-1.79-4-4-4zM12 14c-1.1 0-2-.9-2-2s.9-2 2-2s2 .9 2 2s-.9 2-2 2z";

export default function NavRail({
  activeIndex,
  width = 1280,
  height = 800,
  inCanvas = false,
}: {
  activeIndex: number;
  /** Size of the screen the rail belongs to, in dp. */
  width?: number;
  height?: number;
  inCanvas?: boolean;
}) {
  const gap = (height - BODY_TOP - BODY_BOTTOM - ROW * 4) / 5;
  const centres = [0, 1, 2, 3].map((index) => BODY_TOP + gap * (index + 1) + ROW * (index + 0.5));
  const line = centres[3] - centres[0];

  const rail = (
    <>
      <span
        className="absolute flex size-[40px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-star font-serif text-[13px] leading-none font-medium text-mockup-ink"
        style={{ left: RAIL_X, top: 76 }}
      >
        {DEMO_ACCOUNT.monogram}
      </span>

      <span
        className="absolute w-px -translate-x-1/2 bg-mockup-ink/20"
        style={{ left: RAIL_X, top: centres[0], height: line }}
      />
      {/* Each section is one star that grows into the accent, on its halo,
          when it is the lit one, and shrinks back to a dim point. */}
      {centres.map((y, index) => {
        const active = index === activeIndex;
        return (
          <span
            key={y}
            className="absolute flex size-[20px] -translate-1/2 items-center justify-center"
            style={{ left: RAIL_X, top: y }}
          >
            <span
              className={cx(
                "absolute inset-0 rounded-full bg-star/20 transition-[opacity,scale] duration-300 ease-app-decelerate",
                active ? "scale-100 opacity-100" : "scale-50 opacity-0",
              )}
            />
            <span
              className={cx(
                "relative size-[8px] rounded-full transition-[background-color,scale] duration-300 ease-app-decelerate",
                active ? "scale-100 bg-star" : "scale-[0.625] bg-mockup-ink/55",
              )}
            />
          </span>
        );
      })}

      {/* Ajustes, under its divider */}
      <span
        className="absolute h-px w-[24px] -translate-x-1/2 bg-mockup-ink/20"
        style={{ left: RAIL_X, top: height - 110.5 }}
      />
      <span className="absolute -translate-1/2 text-mockup-ink/60" style={{ left: RAIL_X, top: height - 76 }}>
        <AppIcon d={SETTINGS} size={20} />
      </span>
    </>
  );

  return inCanvas ? (
    <div className="pointer-events-none absolute inset-0">{rail}</div>
  ) : (
    <ScaledCanvas width={width} height={height} className="pointer-events-none">
      {rail}
    </ScaledCanvas>
  );
}
