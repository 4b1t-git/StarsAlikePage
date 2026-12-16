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
 * Tu historia) and the "+" with its two chevrons. Inside an open notebook the "+"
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

/**
 * The avatar's toothed ring on its 52 dp button: eight soft teeth that swell
 * from 21.5 dp in each valley to 26 dp at each crown, the first one pointing
 * up (the app's softGearRadius: a cosine shaped through tanh).
 */
const AVATAR_RING = (() => {
  const teeth = 8;
  const crown = 2.2;
  const points: string[] = [];
  for (let step = 0; step < teeth * 24; step += 1) {
    const angle = (step / (teeth * 24)) * Math.PI * 2;
    const shaped = Math.tanh(crown * Math.cos((angle + Math.PI / 2) * teeth)) / Math.tanh(crown);
    const radius = 23.75 + 2.25 * shaped;
    points.push(`${(26 + radius * Math.cos(angle)).toFixed(2)} ${(26 + radius * Math.sin(angle)).toFixed(2)}`);
  }
  return `M${points.join("L")}Z`;
})();

/** Material's rounded KeyboardArrowUp, the chevrons over the "+". */
const CHEVRON_UP =
  "M8.12 14.71L12 10.83l3.88 3.88c.39.39 1.02.39 1.41 0c.39-.39.39-1.02 0-1.41L12.7 8.71c-.39-.39-1.02-.39-1.41 0L6.7 13.3c-.39.39-.39 1.02 0 1.41c.39.38 1.03.39 1.42 0z";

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

      {/* The avatar: the photo, a full circle, inside a toothed ring drawn like
          a tab of the pill (the bar's surface, a fine dim line). */}
      <span className="absolute top-[836px] left-[14px] flex size-[52px] items-center justify-center font-serif text-[15px] font-semibold text-mockup-ink drop-shadow-[0_8px_12px_rgb(0_0_0/0.35)]">
        <svg aria-hidden="true" viewBox="0 0 52 52" className="absolute inset-0 size-full">
          <path
            d={AVATAR_RING}
            className="fill-mockup-nav stroke-mockup-ink/38"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="26" r="19.5" className="fill-mockup-ink/8" />
        </svg>
        <span className="relative">{DEMO_ACCOUNT.monogram}</span>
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
        {/* Two chevrons that taper away from the "+", rising one after the other. */}
        <AppIcon
          d={CHEVRON_UP}
          size={16}
          className="chevron-bob absolute -top-[22px] left-1/2 -ml-[8px] text-star opacity-90 [--bob-delay:330ms]"
        />
        <AppIcon
          d={CHEVRON_UP}
          size={22}
          className="chevron-bob absolute -top-[17px] left-1/2 -ml-[11px] text-star opacity-90"
        />
      </span>
    </ScaledCanvas>
  );
}
