"use client";

import type { ReactNode } from "react";
import { cx } from "@/components/ui/cx";
import { ACCENTS, SCREENS, THEMES, accentOf, type AccentId, type Look, type ScreenId, type ThemeId } from "./looks";

/**
 * ShowcaseControls: the dock under the devices. Three native radio groups
 * (screen, theme, accent), so keyboard and screen reader behavior is the
 * platform's own: Tab enters a group on its checked option, the arrow keys
 * move and select, and each option is announced with its group and state.
 * The inputs are visually hidden; their labels carry the visible state,
 * the 44px touch targets and the focus ring.
 *
 * Layout: below `lg` a stacked panel (screens, then theme with the current
 * accent name, then the swatches); from `lg` one floating pill. Radii follow
 * the nested rule at both sizes: panel 24 / group 16 / option 12 with 8 and
 * 4px gaps, and fully round from `lg`, where the heights make every level a
 * pill (68 / 52 / 44px).
 */

type Option<Id extends string> = { id: Id; label: string; swatch?: string };

function Segmented<Id extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  className,
}: {
  legend: string;
  name: string;
  options: ReadonlyArray<Option<Id>>;
  value: Id;
  onChange: (id: Id) => void;
  className?: string;
}) {
  return (
    <fieldset className={cx("flex min-w-0 rounded-2xl bg-surface-2 p-1 lg:rounded-full", className)}>
      <legend className="sr-only">{legend}</legend>
      {options.map((option) => (
        <label key={option.id} className="flex flex-1 cursor-pointer lg:flex-none">
          <input
            type="radio"
            name={name}
            value={option.id}
            checked={value === option.id}
            onChange={() => onChange(option.id)}
            className="peer sr-only"
          />
          <span
            className={cx(
              "flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-3 text-sm font-medium whitespace-nowrap text-fg-secondary sm:px-4 lg:rounded-full",
              "transition-[background-color,color,scale] duration-300 ease-fluid hover:text-fg active:scale-[0.98]",
              "peer-checked:bg-surface-4 peer-checked:text-fg peer-checked:inset-shadow-glass",
              "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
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
          </span>
        </label>
      ))}
    </fieldset>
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
    <fieldset className={cx("flex min-w-0 justify-between lg:justify-start", className)}>
      <legend className="sr-only">Color de acento</legend>
      {ACCENTS.map((accent) => (
        <label
          key={accent.id}
          title={accent.name}
          className="group/swatch relative flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
        >
          <input
            type="radio"
            name="showcase-accent"
            value={accent.id}
            checked={value === accent.id}
            onChange={() => onChange(accent.id)}
            className="peer sr-only"
          />
          {/* Selection ring, and the focus ring outside it. */}
          <span
            aria-hidden="true"
            className={cx(
              "absolute inset-1 rounded-full ring-2 ring-fg opacity-0 transition-opacity duration-300 ease-fluid peer-checked:opacity-100",
              "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
            )}
          />
          <span
            aria-hidden="true"
            className="size-7 rounded-full ring-1 ring-black/25 ring-inset transition-transform duration-300 ease-fluid group-hover/swatch:scale-110 group-active/swatch:scale-95"
            style={{ backgroundColor: accent.color }}
          />
          <span className="sr-only">{accent.name}</span>
        </label>
      ))}
    </fieldset>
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
  onTheme,
  onAccent,
  children,
}: {
  look: Look;
  onScreen: (id: ScreenId) => void;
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
          legend="Pantalla"
          name="showcase-screen"
          options={SCREENS}
          value={look.screen}
          onChange={onScreen}
          className="order-1 basis-full lg:basis-auto"
        />
        <Divider className="order-1" />
        <Segmented
          legend="Tema"
          name="showcase-theme"
          options={THEMES}
          value={look.theme}
          onChange={onTheme}
          className="order-2"
        />
        <Divider className="order-2" />
        {/* The current accent's name. Below lg it sits beside the theme
            toggle; from lg it closes the row after the swatches. The radio
            already announces it, so it is hidden from assistive tech. */}
        <span
          aria-hidden="true"
          className="order-3 ml-auto pr-3 text-sm text-fg-secondary lg:order-5 lg:ml-0 lg:w-20 lg:pr-0 lg:pl-1"
        >
          <span className="text-fg-tertiary lg:hidden">Acento </span>
          <span className="font-medium text-fg">{accent.name}</span>
        </span>
        <Swatches
          value={look.accent}
          onChange={onAccent}
          className="order-4 basis-full px-1 lg:basis-auto lg:px-0"
        />
      </div>
      {children}
    </div>
  );
}
