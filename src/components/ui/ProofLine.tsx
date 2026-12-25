import type { CSSProperties } from "react";
import { cx } from "./cx";

/** The three facts that sit under every Play button (S6, hero and final CTA). */
export const PROOF_POINTS = [
  "Gratis para escribir sin límite",
  "Android 8.0 o superior",
  "Teléfono y tablet",
] as const;

/**
 * ProofLine: the reassurance line placed directly under a PlayStoreButton.
 * Each fact carries a mark drawn for the page: a fine ring and a check that
 * trace themselves, one fact after another, while a soft light of the accent
 * blooms behind the mark and the words settle into place. At rest a glint
 * passes along the marks every few seconds. The motion is CSS only
 * (globals.css, "Proof line"): it starts with the hero's entrance, or when a
 * `Reveal` around it comes into view; with reduced motion, or without CSS
 * animations, the line is simply there.
 *
 * On phones the facts stack, one per line with their marks in one column, so
 * the list never breaks into a ragged one-then-two; from `sm` they sit in a
 * row. Use `align="center"` when the button above is centered: the stacked
 * list then centers as a block. `points` swaps in another set of facts with
 * the same look (Plans uses it under each plan). The marks take the accent in
 * scope, so they are gold on the Premium card. Delay the whole line with
 * `[--proof-start:500ms]`.
 *
 *   <PlayStoreButton />
 *   <ProofLine className="mt-6" />
 */
export default function ProofLine({
  align = "start",
  points = PROOF_POINTS,
  className,
}: {
  align?: "start" | "center";
  points?: readonly string[];
  className?: string;
}) {
  return (
    <ul
      className={cx(
        "proof-line flex flex-col gap-3 text-sm text-fg-secondary sm:flex-row sm:flex-wrap sm:gap-x-6",
        align === "center" && "mx-auto w-fit sm:w-auto sm:justify-center",
        className,
      )}
    >
      {points.map((point, index) => (
        <li key={point} className="flex items-center gap-2" style={{ "--proof-index": index } as CSSProperties}>
          <span aria-hidden="true" className="proof-mark relative size-5 shrink-0 text-accent">
            {/* One motion per layer, and none on the drawing itself: that is
                what lets the compositor run the bloom and the glint. */}
            <span className="proof-bloom absolute inset-0 rounded-full bg-accent blur-sm" />
            <span className="proof-glow absolute inset-0 rounded-full bg-accent blur-sm" />
            <span className="proof-glint relative block size-full">
              <svg viewBox="0 0 20 20" fill="none" className="block size-full">
                <circle
                  className="proof-ring"
                  cx="10"
                  cy="10"
                  r="8.5"
                  pathLength="1"
                  stroke="currentColor"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                  transform="rotate(-90 10 10)"
                />
                <path
                  className="proof-check"
                  d="M6.4 10.5l2.5 2.5 4.8-5.5"
                  pathLength="1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
          <span className="proof-text inline-block">{point}</span>
        </li>
      ))}
    </ul>
  );
}
