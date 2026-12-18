"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

/**
 * Reveal: the one scroll reveal for the page. As its element enters the
 * viewport it fades up from `translate-y-16 blur-md opacity-0` to rest over
 * 1000ms on the fluid curve (skill B7). Use it for below-the-fold content;
 * the hero uses the CSS `animate-hero-rise` entrance instead.
 *
 *   <Reveal>…</Reveal>
 *   <Reveal as="li" delay={i * 80}>…</Reveal>      // stagger siblings by 80ms
 *
 * Guarantees: content is visible without JavaScript and before hydration;
 * elements already on screen when the runtime boots are never hidden; only
 * transform, opacity and filter animate, so nothing shifts layout; one shared
 * IntersectionObserver (no scroll listeners); reduced motion shows the final
 * state immediately. Do not put your own transform, opacity or filter
 * utilities on the Reveal element itself; wrap the thing you animate.
 */

type RevealTag =
  | "div"
  | "section"
  | "article"
  | "header"
  | "footer"
  | "figure"
  | "li"
  | "ol"
  | "ul"
  | "dl"
  | "p"
  | "span"
  | "h2"
  | "h3"
  | "blockquote";

type RevealProps = {
  as?: RevealTag;
  /** Delay in ms before this element animates, for staggering siblings. */
  delay?: number;
  id?: string;
  className?: string;
  children?: ReactNode;
};

let observer: IntersectionObserver | null = null;
let readyScheduled = false;

function reveal(element: Element) {
  element.setAttribute("data-revealed", "");
  observer?.unobserve(element);
}

function getObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) reveal(entry.target);
        }
      },
      // Trigger a little after the element's top crosses the bottom edge.
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
  }
  return observer;
}

function isOnScreen(element: Element): boolean {
  const rect = element.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

export default function Reveal({
  as = "div",
  delay = 0,
  id,
  className,
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const root = document.documentElement;
    if (!root.hasAttribute("data-reveal-ready")) {
      // First boot: anything already visible stays visible. The hidden state
      // only switches on after every Reveal in this commit has run.
      if (isOnScreen(element)) {
        element.setAttribute("data-revealed", "");
        return;
      }
      if (!readyScheduled) {
        readyScheduled = true;
        queueMicrotask(() => root.setAttribute("data-reveal-ready", ""));
      }
    }

    if ("IntersectionObserver" in window) {
      const io = getObserver();
      io.observe(element);
      return () => io.unobserve(element);
    }

    reveal(element);
  }, []);

  const Tag = as as ElementType;
  const style = delay
    ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
    : undefined;

  return (
    <Tag ref={ref} id={id} data-reveal="" className={className} style={style}>
      {children}
    </Tag>
  );
}
