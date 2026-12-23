"use client";

import { cx } from "@/components/ui/cx";
import { STORY_STEPS, useStoryStep } from "@/components/mockups/constellationStory";

/**
 * The four steps of the constellation's story, under its device: the one
 * being told is lit and the ones already told stay marked. While no story is
 * running (reduced motion, off screen, no JavaScript) it is a plain list.
 */
export default function StorySteps() {
  const step = useStoryStep();
  return (
    <ol className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
      {STORY_STEPS.map((label, index) => {
        const current = index === step;
        const told = step === -1 || index < step;
        return (
          <li key={label} className="flex flex-col gap-2">
            <span className="h-0.5 overflow-hidden rounded-full bg-surface-3">
              <span
                className={cx(
                  "block h-full origin-left rounded-full bg-accent transition-transform duration-700 ease-fluid",
                  current || (told && step !== -1) ? "scale-x-100" : "scale-x-0",
                )}
              />
            </span>
            <span
              className={cx(
                "flex items-baseline gap-2 text-sm transition-colors duration-500 ease-fluid",
                current ? "text-fg" : told ? "text-fg-secondary" : "text-fg-tertiary",
              )}
            >
              <span className={cx("font-mono text-xs tabular-nums transition-colors duration-500 ease-fluid", current ? "text-accent" : "")}>
                {index + 1}
              </span>
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
