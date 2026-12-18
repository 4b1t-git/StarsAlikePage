import { Plus, StarFour } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import { cx } from "./cx";

/**
 * Disclosure: content a reader opens on demand, on native <details>. It works
 * without JavaScript, answers to the keyboard and to screen readers, and
 * browsers can find and open its text from in page search. The plus in the
 * margin turns into a lit star while it is open; the panel grows and shrinks
 * smoothly where the browser allows it (globals.css, `.disclosure`).
 *
 *   <Disclosure summary={<h3 className="text-lg font-medium">…</h3>}>
 *     <p>…</p>
 *   </Disclosure>
 *
 * The content lines up with the summary text, past the marker.
 */
export default function Disclosure({
  summary,
  children,
  open,
  className,
}: {
  summary: ReactNode;
  children: ReactNode;
  /** Start open. The visitor can still close it. */
  open?: boolean;
  className?: string;
}) {
  return (
    <details open={open} className={cx("disclosure group/disclosure", className)}>
      <summary className="group/summary flex cursor-pointer list-none items-start gap-3 rounded-lg py-6 md:gap-4 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="relative mt-1 size-5 shrink-0 transition-transform duration-300 ease-fluid group-active/summary:scale-[0.98] md:mt-0.5 md:size-6"
        >
          <Plus className="absolute inset-0 size-full p-0.5 text-fg-tertiary transition-[opacity,rotate,scale,color] duration-700 ease-fluid group-open/disclosure:scale-50 group-open/disclosure:rotate-90 group-open/disclosure:opacity-0 group-hover/summary:text-accent" />
          <StarFour className="absolute inset-0 size-full scale-50 -rotate-90 p-0.5 text-accent opacity-0 transition-[opacity,rotate,scale] duration-700 ease-fluid group-open/disclosure:scale-100 group-open/disclosure:rotate-0 group-open/disclosure:opacity-100" />
        </span>
        {summary}
      </summary>

      {/* The panel has no padding of its own, so it can collapse to nothing. */}
      <div className="-mt-2">
        <div className="pb-8 pl-8 md:pl-10">{children}</div>
      </div>
    </details>
  );
}
