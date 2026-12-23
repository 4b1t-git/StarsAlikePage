"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { prefersReducedMotion } from "@/lib/easing";

/**
 * The story the close constellation tells, over and over while it is on
 * screen: someone writes a page, mentions another one with the link button,
 * the page is saved, and it rises into the sky as a star tied to its notebook,
 * its tags and the page it mentions.
 *
 * `useConstellationStory` runs it for the render that shows it and
 * `useStoryStep` lets the page outside the device follow along. Still (reduced
 * motion, or before it first runs) there is no story: the sky is whole and no
 * step is singled out.
 */

/** What the person writes. The mention sits between BEFORE and AFTER. */
export const STORY_TEXT = {
  first: "Caminar sin mapa me enseñó más que cualquier guía.",
  before: "Después de ",
  after: " me senté a escribir esto.",
} as const;

const WRITTEN = STORY_TEXT.first.length + STORY_TEXT.before.length + STORY_TEXT.after.length;

export type Story = {
  /** Where the sheet is: waiting out of sight, open, or flying into its star. */
  sheet: "rest" | "open" | "fly";
  /** Characters written so far, counted over first, before and after. */
  typed: number;
  /** The link button is held down. */
  pressing: boolean;
  /** The mention is in the text. */
  linked: boolean;
  saved: boolean;
  /** How much of the page's star is in the sky (GraphSvg `bornStage`). */
  stage: 0 | 1 | 2 | 3;
};

const STILL: Story = { sheet: "rest", typed: WRITTEN, pressing: false, linked: true, saved: true, stage: 3 };
const BLANK: Story = { sheet: "rest", typed: 0, pressing: false, linked: false, saved: false, stage: 0 };

/* The step being told, shared with the page around the device. */
export const STORY_STEPS = ["Escribes", "Enlazas", "Guardas", "Brilla conectada"] as const;

let currentStep = -1;
const listeners = new Set<() => void>();
function setStep(step: number) {
  if (step === currentStep) return;
  currentStep = step;
  listeners.forEach((listener) => listener());
}
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** The step being told (0 to 3), or -1 when the story is not running. */
export function useStoryStep(): number {
  return useSyncExternalStore(
    subscribe,
    () => currentStep,
    () => -1,
  );
}

const KEY_MS = 34;

/**
 * Runs the story while `root` is on screen and `enabled`. Returns the state to
 * draw, or null when there is no story to tell (the sky is then drawn whole).
 */
export function useConstellationStory(root: RefObject<HTMLElement | null>, enabled: boolean): Story | null {
  const [story, setStory] = useState<Story | null>(null);
  const [visible, setVisible] = useState(false);
  const latest = useRef<Story>(STILL);

  useEffect(() => {
    const element = root.current;
    if (!element || !enabled) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [root, enabled]);

  useEffect(() => {
    if (!enabled || !visible || prefersReducedMotion()) return;
    let cancelled = false;
    let timer = 0;
    const wait = (ms: number) =>
      new Promise<void>((resolve, reject) => {
        timer = window.setTimeout(() => (cancelled ? reject(new Error("cancelled")) : resolve()), ms);
      });
    const draw = (patch: Partial<Story>) => {
      latest.current = { ...latest.current, ...patch };
      setStory(latest.current);
    };
    const type = async (upTo: number) => {
      while (latest.current.typed < upTo) {
        draw({ typed: latest.current.typed + 1 });
        // A breath after a comma or a full stop, as a hand would take.
        await wait(KEY_MS + (latest.current.typed % 7 === 0 ? 26 : 0));
      }
    };

    const tell = async () => {
      for (;;) {
        latest.current = BLANK;
        setStory(BLANK);
        setStep(0);
        await wait(80);
        draw({ sheet: "open" });
        await wait(900);
        await type(STORY_TEXT.first.length);
        await wait(320);
        await type(STORY_TEXT.first.length + STORY_TEXT.before.length);
        await wait(260);

        setStep(1);
        draw({ pressing: true });
        await wait(420);
        draw({ linked: true });
        await wait(520);
        draw({ pressing: false });
        await wait(500);
        await type(WRITTEN);
        await wait(700);

        setStep(2);
        draw({ saved: true });
        await wait(1300);
        draw({ sheet: "fly" });
        await wait(620);

        setStep(3);
        draw({ stage: 1 });
        await wait(700);
        draw({ stage: 2 });
        await wait(1400);
        draw({ stage: 3 });
        await wait(6000);

        // The sheet waits out of sight while the star fades for the next telling.
        draw({ stage: 0, sheet: "rest" });
        await wait(700);
      }
    };
    tell().catch(() => {});

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      // Off screen the sky rests whole.
      latest.current = STILL;
      setStory(null);
      setStep(-1);
    };
  }, [enabled, visible]);

  return story;
}
