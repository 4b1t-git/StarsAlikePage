"use client";

import type { ReactNode } from "react";
import { cx } from "@/components/ui/cx";
import { ACCENTS, SCREENS, THEMES, accentOf, type AccentId, type Look, type ScreenId, type ThemeId } from "./looks";

/**
 * ShowcaseControls: the dock under the devices. Every control is a real
 * button: the options of each group carry `aria-pressed`, so a screen reader
 * announces the group, the option and whether it is on; Tab walks them and
 * Enter or Space chooses. The arrows step through the screens (here from
 * `md`; below it they flank the phone, see ShowcaseStage). Focus shows the
 * page's accent ring outside the option.
 *
 * Layout: below `lg` a stacked panel (screens, then theme with the current
 * accent name, then the swatches); from `lg` one floating pill. Radii follow
 * the nested rule at both sizes: panel 24 / group 16 / option 12 with 8 and
 * 4px gaps, and fully round from `lg`, where the heights make every level a
 * pill (68 / 52 / 44px).
 */

type Option<Id extends string> = { id: Id; label: string; swatch?: string };

const FOCUS_RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const CHEVRON: Record<1 | -1, string> = { [-1]: "m14.5 6-6 6 6 6", [1]: "m9.5 6 6 6-6 6" };

/** Previous or next screen: a 44px round button with a chevron. */
export function StepButton({
  delta,
  onStep,
  className,
}: {
  delta: 1 | -1;
  onStep: (delta: 1 | -1) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={delta > 0 ? "Pantalla siguiente" : "Pantalla anterior"}
      onClick={() => onStep(delta)}
      className={cx(
        "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-fg-secondary",
        "transition-[color,scale] duration-300 ease-fluid hover:text-fg active:scale-95",
        FOCUS_RING,
        className,
      )}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={CHEVRON[delta]} />
      </svg>
    </button>
  );
}

function Segmented<Id extends string>({
  label,
  options,
  value,
  onChange,
  className,
  start,
  end,
}: {
  label: string;
  options: ReadonlyArray<Option<Id>>;
  value: Id;
  onChange: (id: Id) => void;
  className?: string;
  start?: ReactNode;
  end?: ReactNode;
}) {
  return (
    <div role="group" aria-label={label} className={cx("flex min-w-0 rounded-2xl bg-surface-2 p-1 lg:rounded-full", className)}>
      {start}
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={cx(
            "flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-3 text-sm font-medium whitespace-nowrap text-fg-secondary sm:px-4 lg:flex-none lg:rounded-full",
            "transition-[background-color,color,scale] duration-300 ease-fluid hover:text-fg active:scale-[0.98]",
            "aria-pressed:bg-surface-4 aria-pressed:text-fg aria-pressed:inset-shadow-glass",
            FOCUS_RING,
          )}
        >
          {option.swatch ? (
            <span
              aria-hidden="true"
              className="size-3 shrink-0 rounded-full ring-1 ring-white/25"
              style={{ backgroundColor: option.swatch }}
            />
          ) : null}
          {option.label}
        </button>
      ))}
      {end}
    </div>
  );
}

function Swatches({
  value,
  onChange,
  className,
}: {
  value: AccentId;
  onChange: (id: AccentId) => void;
  className?: string;
}) {
  return (
    <div role="group" aria-label="Color de acento" className={cx("flex min-w-0 justify-between lg:justify-start", className)}>
      {ACCENTS.map((accent) => (
        <button
          key={accent.id}
          type="button"
          title={accent.name}
          aria-label={accent.name}
          aria-pressed={value === accent.id}
          onClick={() => onChange(accent.id)}
          className={cx(
            "group/swatch relative flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full",
            FOCUS_RING,
          )}
        >
          {/* Selection ring. */}
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-full ring-2 ring-fg opacity-0 transition-opacity duration-300 ease-fluid group-aria-pressed/swatch:opacity-100"
          />
          <span
            aria-hidden="true"
            className="size-7 rounded-full ring-1 ring-black/25 ring-inset transition-transform duration-300 ease-fluid group-hover/swatch:scale-110 group-active/swatch:scale-95"
            style={{ backgroundColor: accent.color }}
          />
        </button>
      ))}
    </div>
  );
}

/** Hairline between groups in the `lg` pill. `className` carries its flex
 *  order, the same as the group before it so it follows that group. */
function Divider({ className }: { className: string }) {
  return <span aria-hidden="true" className={cx("mx-2 hidden h-8 w-px bg-line-strong lg:block", className)} />;
}

export default function ShowcaseControls({
  look,
  onScreen,
  onStep,
  onTheme,
  onAccent,
  children,
}: {
  look: Look;
  onScreen: (id: ScreenId) => void;
  onStep: (delta: 1 | -1) => void;
  onTheme: (id: ThemeId) => void;
  onAccent: (id: AccentId) => void;
  /** Rendered under the dock (the free versus Premium note). */
  children?: ReactNode;
}) {
  const accent = accentOf(look.accent);

  return (
    <div className="flex flex-col items-center">
      <div
        className={cx(
          "showcase-dock flex w-full max-w-md flex-wrap items-center gap-2 rounded-3xl bg-surface-1 p-2 ring-1 ring-line inset-shadow-glass",
          "lg:w-max lg:max-w-none lg:flex-nowrap lg:gap-0 lg:rounded-full lg:shadow-island",
        )}
      >
        <Segmented
          label="Pantalla"
          options={SCREENS}
          value={look.screen}
          onChange={onScreen}
          className="order-1 basis-full lg:basis-auto"
          start={<StepButton delta={-1} onStep={onStep} className="hidden md:flex" />}
          end={<StepButton delta={1} onStep={onStep} className="hidden md:flex" />}
        />
        <Divider className="order-1" />
        <Segmented label="Tema" options={THEMES} value={look.theme} onChange={onTheme} className="order-2" />
        <Divider className="order-2" />
        {/* The current accent's name. Below lg it sits beside the theme
            toggle; from lg it closes the row after the swatches. The pressed
            swatch already announces it, so it is hidden from assistive tech. */}
        <span
          aria-hidden="true"
          className="order-3 ml-auto pr-3 text-sm text-fg-secondary lg:order-5 lg:ml-0 lg:w-20 lg:pr-0 lg:pl-1"
        >
          <span className="text-fg-tertiary lg:hidden">Acento </span>
          <span className="font-medium text-fg">{accent.name}</span>
        </span>
        <Swatches value={look.accent} onChange={onAccent} className="order-4 basis-full px-1 lg:basis-auto lg:px-0" />
      </div>
      {children}
    </div>
  );
}
