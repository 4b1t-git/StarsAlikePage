import type { ReactNode } from "react";
import { cx } from "@/components/ui/cx";

/**
 * Keycap: a physical key drawn from system tokens, used as imagery inside a
 * benefit scene (the `/` that opens the block menu). Decorative: the same hint is in the copy as a <Kbd>.
 *
 * Nested radius: a 16px cap (`rounded-2xl`) with a 4px skirt holds a 12px
 * face (`rounded-xl`). Lit from above like every other shadow on the page.
 * `pressed` lets its scene press it: it goes down while the scene has
 * `data-key-down` (data-press, globals.css).
 */
export default function Keycap({
  children,
  className,
  pressed = false,
}: {
  children: ReactNode;
  className?: string;
  pressed?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      data-press={pressed ? "" : undefined}
      className={cx(
        "inline-flex rounded-2xl bg-surface-2 p-1 ring-1 ring-white/10 shadow-key",
        className,
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-xl bg-surface-3 font-mono text-2xl font-medium text-fg inset-shadow-glass md:size-16 md:text-3xl">
        {children}
      </span>
    </span>
  );
}
