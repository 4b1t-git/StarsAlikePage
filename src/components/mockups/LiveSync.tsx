"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { CloudArrowUp, CloudCheck } from "@phosphor-icons/react";
import { AppIcon } from "@/components/ui/DeviceFrame";
import { cx } from "@/components/ui/cx";

/**
 * LiveSync: one line written on the phone and arriving on the tablet, for the
 * scene that shows the same page on both devices. Three pieces share one
 * clock, so they can sit in different devices of a server rendered scene:
 *
 *   <SyncLine device="phone" />   the line being typed, with its caret
 *   <SyncLine device="tablet" />  the same line, half a second behind
 *   <SyncCloud />                 the cloud in a paper's corner: plain while
 *                                 the line travels, checked once it is saved
 *   <SyncBadge />                 the scene's own mark of the same state
 *
 * The loop: a pause, the line is typed, it is saved, it rests, it clears. It
 * runs only while one of the pieces is on screen and motion is welcome.
 * Without JavaScript, with reduced motion and before it starts, everything
 * rests on the saved line.
 */

const LINE = "Mañana subo al monte Inari antes del amanecer.";

/** One step of the clock, in ms, and the loop measured in steps. */
const STEP_MS = 72;
const START = 16;
const LAG = 7;
const SAVED = START + LINE.length + LAG + 5;
const CLEAR = SAVED + 46;
const TOTAL = CLEAR + 9;
/** The step shown at rest: the line written on both devices and saved. */
const REST = SAVED;

let step = REST;
let watchers = 0;
let timer = 0;
const listeners = new Set<() => void>();

function sync() {
  const run = watchers > 0 && window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
  if (run && !timer) {
    timer = window.setInterval(() => {
      step = (step + 1) % TOTAL;
      listeners.forEach((notify) => notify());
    }, STEP_MS);
  } else if (!run && timer) {
    window.clearInterval(timer);
    timer = 0;
  }
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

/** The clock's step; the element keeps the clock running while it is on screen. */
function useSyncStep<T extends Element>() {
  const ref = useRef<T>(null);
  const current = useSyncExternalStore(
    subscribe,
    () => step,
    () => REST,
  );
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let seen = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === seen) return;
      seen = entry.isIntersecting;
      watchers += seen ? 1 : -1;
      sync();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      if (seen) watchers -= 1;
      sync();
    };
  }, []);
  return [ref, current] as const;
}

const isSaved = (current: number) => current >= SAVED && current < CLEAR;
const isClearing = (current: number) => current >= CLEAR;

export function SyncLine({ device }: { device: "phone" | "tablet" }) {
  const [ref, current] = useSyncStep<HTMLParagraphElement>();
  const behind = device === "tablet" ? LAG : 0;
  const typed = Math.min(Math.max(current - START - behind, 0), LINE.length);
  return (
    <p
      ref={ref}
      className={cx(
        "min-h-[28px] transition-opacity duration-500 ease-fluid",
        isClearing(current) ? "opacity-0" : "opacity-100",
      )}
    >
      {LINE.slice(0, typed)}
      {device === "phone" ? (
        <span
          className={cx(
            "mx-[1px] inline-block h-[20px] w-[2px] translate-y-[4px] bg-star",
            (typed === 0 || typed === LINE.length) && "caret-blink",
          )}
        />
      ) : null}
    </p>
  );
}

/** The cloud in a paper's corner, in the app's own glyphs. */
export function SyncCloud({
  plain,
  done,
  size,
  className,
}: {
  /** Path data of the two glyphs, on a 24 unit grid. */
  plain: string;
  done: string;
  size: number;
  className?: string;
}) {
  const [ref, current] = useSyncStep<HTMLSpanElement>();
  const saved = isSaved(current);
  return (
    <span ref={ref} className={className}>
      <span key={saved ? "done" : "plain"} className="sync-pop block">
        <AppIcon d={saved ? done : plain} size={size} />
      </span>
    </span>
  );
}

/** The scene's mark: the line on its way up, then saved. */
export function SyncBadge({ className }: { className?: string }) {
  const [ref, current] = useSyncStep<HTMLSpanElement>();
  const saved = isSaved(current);
  const Icon = saved ? CloudCheck : CloudArrowUp;
  return (
    <span ref={ref} className={className}>
      <span key={saved ? "done" : "up"} className="sync-pop flex">
        <Icon
          aria-hidden="true"
          className={cx(
            "size-5 transition-colors duration-500 ease-fluid md:size-6",
            saved ? "text-accent" : "text-fg-secondary",
          )}
        />
      </span>
    </span>
  );
}
