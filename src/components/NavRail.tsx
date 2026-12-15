"use client";

import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { asset } from "@/lib/assets";

const DESIGN_W = 1280;
const DESIGN_H = 800;

/**
 * The tablet navigation rail (DashboardScreen.kt): the avatar on top, then
 * the four sections on one hairline (Inicio, Cuadernos, Constelación, Tu
 * historia; `Section` enum and `menuItems`), then Ajustes below a short
 * divider. Positions are taken from a real tablet capture and laid out on the
 * same 1280 x 800 canvas as the screens, so the rail scales with them. It sits
 * above the screen layers and stays put while they change, as in the app.
 */

/** Centre of each section dot, top to bottom. */
const SECTION_Y = [202, 335, 468, 600];
const RAIL_X = 31;

export default function NavRail({ activeIndex }: { activeIndex: number }) {
  return (
    <ScaledCanvas width={DESIGN_W} height={DESIGN_H} className="pointer-events-none">
      <span
        className="absolute top-[26px] left-[11px] h-[40px] w-[40px] overflow-hidden rounded-full bg-cosmos-deep ring-2 ring-mockup-ink-ghost"
        style={{ background: `url('${asset("/mockups/abril_avatar.webp")}') center/cover` }}
      />

      <span
        className="absolute w-px bg-mockup-hairline"
        style={{ left: RAIL_X, top: SECTION_Y[0], height: SECTION_Y[3] - SECTION_Y[0] }}
      />

      {SECTION_Y.map((y, index) =>
        index === activeIndex ? (
          <span
            key={y}
            className="absolute flex h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ring-[0.5px] ring-star/40"
            style={{ left: RAIL_X + 0.5, top: y, backgroundColor: "var(--color-star-ghost)" }}
          >
            <span className="block h-[7px] w-[7px] rounded-full bg-star shadow-[0_0_8px_var(--color-star)]" />
          </span>
        ) : (
          <span
            key={y}
            className="absolute h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mockup-ink-ghost"
            style={{ left: RAIL_X + 0.5, top: y }}
          />
        ),
      )}

      {/* Ajustes, below its divider */}
      <span className="absolute top-[716px] left-[19px] h-px w-[25px] bg-mockup-hairline" />
      <span
        className="absolute h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mockup-ink-ghost"
        style={{ left: RAIL_X + 0.5, top: 754 }}
      />
    </ScaledCanvas>
  );
}
