"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AppIcon, SystemBars } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { cx } from "@/components/ui/cx";
import { mockupCover } from "@/lib/assets";
import { DEMO_ACCOUNT } from "@/lib/demoContent";
import { PHONE_H, PHONE_W } from "./canvas";
import { fastOutLinearIn, linearOutSlowIn, prefersReducedMotion } from "@/lib/easing";
import { ComposeIcon, HistoryIcon, HomeStarIcon, ICON, NotebookIcon } from "./parts";


/**
 * The phone's system bars and bottom bar (DashboardScreen.kt), drawn above the
 * screen and kept still while it changes, as in the app: the account's
 * photo, the pill with the four sections (Inicio, Cuadernos, Constelación,
 * Tu historia) and the "+" with its two chevrons. Measured on the phone
 * captures (411 × 923 dp).
 *
 *   pill     56 dp, radius 28, 0.5 dp hairline, slots of 60.75 dp
 *   active   the accent, on a radial glow of the accent at 32%
 *   resting  the ink at 38%
 *
 * It moves as the app's does. A section's tint crosses in 220 ms and the icon
 * that becomes active swells to 1.16 and settles (PillTab). The "+" says what
 * it will make: a note, a notebook on Cuadernos, a page inside a notebook; when
 * that changes its glyph makes one full turn, dipping as it goes, and the new
 * glyph takes over at the half turn (PlusFabContent).
 */

export type PlusAction = "note" | "notebook" | "page";

const PLUS_GLYPH: Record<PlusAction, ReactNode> = {
  note: <AppIcon d={ICON.add} size={28} />,
  notebook: <NotebookIcon size={24} />,
  page: <ComposeIcon size={24} />,
};

/** Each half of the turn, in ms: out on FastOutLinearIn, in on LinearOutSlowIn. */
const HALF_TURN_MS = 225;

function PlusGlyph({ action }: { action: PlusAction }) {
  const [shown, setShown] = useState(action);
  const glyph = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (action === shown) return;
    const node = glyph.current;
    let frame = 0;
    if (!node || prefersReducedMotion()) {
      frame = window.requestAnimationFrame(() => setShown(action));
      return () => window.cancelAnimationFrame(frame);
    }
    const start = performance.now();
    let swapped = false;
    const tick = (now: number) => {
      const elapsed = now - start;
      const spin =
        elapsed < HALF_TURN_MS
          ? 180 * fastOutLinearIn(elapsed / HALF_TURN_MS)
          : 180 + 180 * linearOutSlowIn((elapsed - HALF_TURN_MS) / HALF_TURN_MS);
      if (spin >= 180 && !swapped) {
        swapped = true;
        setShown(action);
      }
      const done = elapsed >= HALF_TURN_MS * 2;
      node.style.transform = done ? "" : `rotate(${spin}deg) scale(${1 - 0.3 * Math.sin((spin / 360) * Math.PI)})`;
      if (!done) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      node.style.transform = "";
    };
    // `shown` changes at the half turn; the turn must not restart then.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [action]);

  return (
    <span ref={glyph} className="flex will-change-transform">
      {PLUS_GLYPH[shown]}
    </span>
  );
}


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
  plus = "note",
}: {
  /** Section lit in the pill: 0 Inicio, 1 Cuadernos, 2 Constelación. */
  activeIndex: number;
  /** What the "+" makes on this screen. */
  plus?: PlusAction;
}) {
  // The icon that becomes active swells; the one lit from the start does not.
  const [lit, setLit] = useState(activeIndex);
  const [moved, setMoved] = useState(false);
  if (lit !== activeIndex) {
    setLit(activeIndex);
    setMoved(true);
  }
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
        <span
          className="relative size-[39px] rounded-full"
          style={{ background: mockupCover(DEMO_ACCOUNT.photo) }}
        />
      </span>

      <div className="absolute top-[834px] left-[76px] flex h-[56px] w-[255px] items-center rounded-full border-[0.5px] border-mockup-ink/8 bg-mockup-nav px-[6px] shadow-[0_12px_28px_rgb(0_0_0/0.35)]">
        {SLOTS.map((slot, index) => {
          const active = index === activeIndex;
          return (
            <span
              key={slot.key}
              className={cx(
                "relative flex h-full flex-1 items-center justify-center transition-colors duration-[220ms] ease-app",
                active ? "text-star" : "text-mockup-ink/38",
              )}
            >
              <span
                aria-hidden="true"
                className={cx(
                  "absolute top-1/2 left-1/2 size-[56px] -translate-1/2 rounded-full transition-opacity duration-[220ms] ease-app",
                  active ? "opacity-100" : "opacity-0",
                )}
                style={{
                  background:
                    "radial-gradient(closest-side, color-mix(in srgb, var(--color-star) 32%, transparent), transparent)",
                }}
              />
              <span className={cx("relative", active && moved && "nav-bump")}>{slot.icon}</span>
            </span>
          );
        })}
      </div>

      <span className="absolute top-[834px] left-[341px] flex size-[56px] items-center justify-center rounded-full bg-star text-[#06060a] shadow-[0_10px_28px_rgb(0_0_0/0.4)]">
        <PlusGlyph action={plus} />
        {/* Two chevrons that taper away from the "+", rising one after the
            other. The span rises, not the drawing, so the compositor moves it. */}
        <span className="chevron-bob absolute -top-[22px] left-1/2 -ml-[8px] block text-star opacity-90 [--bob-delay:330ms]">
          <AppIcon d={CHEVRON_UP} size={16} />
        </span>
        <span className="chevron-bob absolute -top-[17px] left-1/2 -ml-[11px] block text-star opacity-90">
          <AppIcon d={CHEVRON_UP} size={22} />
        </span>
      </span>
    </ScaledCanvas>
  );
}
