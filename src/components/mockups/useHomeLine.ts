"use client";

import { useSyncExternalStore } from "react";
import { DEMO_HOME, DEMO_HOME_LINES } from "@/lib/demoContent";

/**
 * useHomeLine: the line Inicio says under the greeting. The app draws one of
 * its morning lines each time, without repeats until the list runs out
 * (CozyLineHistory); the renders do the same, once per page load, so every
 * device on the page says the same thing and the next visit says another.
 *
 * The lines not yet shown are kept in localStorage. Without storage (private
 * mode, blocked) the draw is simply random. On the server, and in the stills,
 * it is `DEMO_HOME.line`.
 */
const STORE_KEY = "stars-alike:home-lines";

let drawn: string | undefined;

function draw(): string {
  if (drawn !== undefined) return drawn;
  const all = DEMO_HOME_LINES.map((_, index) => index);
  let left: number[] = [];
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(STORE_KEY) ?? "[]");
    if (Array.isArray(stored)) left = stored.filter((index) => all.includes(index));
  } catch {
    // No storage: fall through to a fresh list.
  }
  if (!left.length) left = all;
  const [index] = left.splice(Math.floor(Math.random() * left.length), 1);
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(left));
  } catch {
    // Nothing to remember it in; the next draw is random.
  }
  drawn = DEMO_HOME_LINES[index];
  return drawn;
}

const subscribe = () => () => undefined;

export function useHomeLine(): string {
  return useSyncExternalStore(subscribe, draw, () => DEMO_HOME.line);
}
