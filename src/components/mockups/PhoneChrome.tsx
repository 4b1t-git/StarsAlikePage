import type { ReactNode } from "react";
import { AppIcon, SystemBars } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { cx } from "@/components/ui/cx";
import { DEMO_ACCOUNT } from "@/lib/demoContent";
import { PHONE_H, PHONE_W } from "./canvas";
import { ComposeIcon, HistoryIcon, HomeStarIcon, ICON } from "./parts";


/**
 * The phone's system bars and bottom bar (DashboardScreen.kt), drawn above the
 * screen and kept still while it changes, as in the app: the account's
 * monogram, the pill with the four sections (Inicio, Cuadernos, Constelación,
 * Tu historia) and the "+" with its chevron. Inside an open notebook the "+"
 * wears the new page glyph. Measured on the phone captures (411 × 923 dp).
 *
 *   pill     56 dp, radius 28, 0.5 dp hairline, slots of 60.75 dp
 *   active   the accent, on a radial glow of the accent at 32%
 *   resting  the ink at 38%
 */

const SLOTS: { key: string; icon: ReactNode }[] = [
  { key: "inicio", icon: <HomeStarIcon /> },
  { key: "cuadernos", icon: <AppIcon d={ICON.book} size={22} /> },
  { key: "constelacion", icon: <AppIcon d={ICON.grain} size={22} /> },
  { key: "historia", icon: <HistoryIcon /> },
];

export default function PhoneChrome({
  activeIndex,
  compose = false,
}: {
  /** Section lit in the pill: 0 Inicio, 1 Cuadernos, 2 Constelación. */
  activeIndex: number;
  /** The "+" offers a new page (inside a notebook). */
  compose?: boolean;
}) {
  return (
    <ScaledCanvas width={PHONE_W} height={PHONE_H} className="pointer-events-none">
      <SystemBars device="phone" />

      <span className="absolute top-[836px] left-[14px] flex size-[52px] items-center justify-center rounded-full border-[0.5px] border-mockup-ink/10 bg-mockup-nav font-serif text-[17px] font-semibold text-mockup-ink shadow-[0_8px_24px_rgb(0_0_0/0.35)]">
        {DEMO_ACCOUNT.monogram}
      </span>

      <div className="absolute top-[834px] left-[76px] flex h-[56px] w-[255px] items-center rounded-full border-[0.5px] border-mockup-ink/8 bg-mockup-nav px-[6px] shadow-[0_12px_28px_rgb(0_0_0/0.35)]">
        {SLOTS.map((slot, index) => (
          <span
            key={slot.key}
            className={cx(
              "relative flex h-full flex-1 items-center justify-center",
              index === activeIndex ? "text-star" : "text-mockup-ink/38",
            )}
          >
            {index === activeIndex ? (
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 size-[56px] -translate-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(closest-side, color-mix(in srgb, var(--color-star) 32%, transparent), transparent)",
                }}
              />
            ) : null}
            <span className="relative">{slot.icon}</span>
          </span>
        ))}
      </div>

      <span className="absolute top-[834px] left-[341px] flex size-[56px] items-center justify-center rounded-full bg-star text-[#06060a] shadow-[0_10px_28px_rgb(0_0_0/0.4)]">
        {compose ? <ComposeIcon size={24} /> : <AppIcon d={ICON.add} size={28} />}
        <AppIcon d={ICON.chevronUp} size={20} className="absolute -top-[16px] left-1/2 -translate-x-1/2 text-star" />
      </span>
    </ScaledCanvas>
  );
}
