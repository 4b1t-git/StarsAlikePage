import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import { cx } from "@/components/ui/cx";

/**
 * BenefitRow: one row of the Benefits zig zag. Below `lg` the copy sits above
 * its scene; from `lg` the copy takes four of twelve columns and the scene the
 * other eight, swapping sides when `flip` is set. Every row shares the same
 * column lines, so copy blocks and scenes align from row to row.
 */
export default function BenefitRow({
  icon,
  title,
  children,
  scene,
  flip = false,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  scene: ReactNode;
  flip?: boolean;
}) {
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-y-12 lg:gap-x-12 xl:gap-x-16">
      <Reveal
        className={cx(
          "max-w-xl lg:col-span-4 lg:row-start-1",
          flip ? "lg:col-start-9" : "lg:col-start-1",
        )}
      >
        <span className="flex size-10 items-center justify-center rounded-xl bg-surface-1 text-accent ring-1 ring-white/10 inset-shadow-glass">
          {icon}
        </span>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight text-fg md:text-3xl">
          {title}
        </h3>
        <p className="mt-4 text-lg text-fg-secondary">{children}</p>
      </Reveal>

      <Reveal
        delay={120}
        className={cx(
          "lg:col-span-8 lg:row-start-1",
          flip ? "lg:col-start-1" : "lg:col-start-5",
        )}
      >
        {/* The scene drifts a little against the copy as the row crosses the
            screen (globals.css, `scroll-drift`): depth, tied to the scroll. */}
        <div className="scroll-drift">{scene}</div>
      </Reveal>
    </article>
  );
}
