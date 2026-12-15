"use client";

import { Fragment, useEffect, useRef } from "react";
import { cx } from "./cx";

/**
 * ScrollWords: large type whose words move from a muted tone (30% of the
 * text color) to full color one at a time, in reading order, as the
 * paragraph travels through the viewport (skill B11, the tagline moment).
 *
 *   <ScrollWords
 *     sentences={[["Lo que no escribes", "se queda dando vueltas."], […]]}
 *     className="text-4xl font-medium tracking-tight"
 *   />
 *
 * Copy is given as sentences made of phrases. Each sentence starts a new
 * line and wraps balanced; from `breakPhrasesFrom` up every phrase gets its
 * own line, so the break points stay meaningful (skill B5).
 *
 * Guarantees: screen readers get one plain sentence (the word spans are
 * aria-hidden); without JavaScript, before hydration and with reduced motion
 * every word is at full color; only opacity animates, on the fluid curve
 * (globals.css, "T2: scroll linked word reveal"). Scroll work is one passive
 * listener batched through requestAnimationFrame, attached only while the
 * paragraph is near the viewport (an IntersectionObserver gates it).
 */

type Breakpoint = "sm" | "md" | "lg";

const PHRASE_BREAK: Record<Breakpoint, string> = {
  sm: "sm:block",
  md: "md:block",
  lg: "lg:block",
};

/** The sweep starts when the paragraph's top reaches this fraction of the
 *  viewport height and ends when its bottom reaches END, so the last word
 *  lights while the sentence still sits comfortably above the middle. */
const START = 0.85;
const END = 0.4;
/** Words that change in the same frame (a fast scroll) cascade by this much. */
const STAGGER_MS = 45;
/** A non-breaking space in the copy keeps two words on the same line where
 *  the sentence wraps freely (below `breakPhrasesFrom`); both still light
 *  one at a time. */
const NBSP = " ";

export default function ScrollWords({
  sentences,
  breakPhrasesFrom = "sm",
  className,
}: {
  sentences: ReadonlyArray<ReadonlyArray<string>>;
  breakPhrasesFrom?: Breakpoint;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const fullText = sentences.map((phrases) => phrases.join(" ")).join(" ");

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const words = Array.from(root.querySelectorAll<HTMLElement>("[data-word]"));
    const total = words.length;
    let lit = 0;
    let frame = 0;
    let listening = false;

    const targetCount = () => {
      const rect = root.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * START;
      const distance = rect.height + start - viewport * END;
      const progress = (start - rect.top) / distance;
      return Math.min(total, Math.max(0, Math.round(progress * total)));
    };

    const apply = (next: number, stagger: boolean) => {
      if (next > lit) {
        for (let i = lit; i < next; i += 1) {
          words[i].style.transitionDelay = stagger ? `${(i - lit) * STAGGER_MS}ms` : "";
          words[i].setAttribute("data-lit", "");
        }
      } else {
        for (let i = lit - 1; i >= next; i -= 1) {
          words[i].style.transitionDelay = stagger ? `${(lit - 1 - i) * STAGGER_MS}ms` : "";
          words[i].removeAttribute("data-lit");
        }
      }
      lit = next;
    };

    const update = () => {
      frame = 0;
      const next = targetCount();
      if (next !== lit) apply(next, true);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
      } else {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      }
    };

    // Arm without a visible flash: settle the current state with transitions
    // off, then turn them on after the browser has painted it once.
    root.setAttribute("data-instant", "");
    apply(targetCount(), false);
    root.setAttribute("data-armed", "");
    let settle = requestAnimationFrame(() => {
      settle = requestAnimationFrame(() => root.removeAttribute("data-instant"));
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        listen(entry.isIntersecting);
        // One last pass on the way out so a fast fling never strands words.
        schedule();
      },
      { rootMargin: "50% 0px" },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      listen(false);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(settle);
      root.removeAttribute("data-armed");
      root.removeAttribute("data-instant");
      for (const word of words) {
        word.removeAttribute("data-lit");
        word.style.transitionDelay = "";
      }
    };
  }, []);

  return (
    <p ref={ref} data-scroll-words="" className={className}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {sentences.map((phrases, sentenceIndex) => (
          <span key={sentenceIndex} className="block text-balance">
            {phrases.map((phrase, phraseIndex) => (
              <Fragment key={phraseIndex}>
                <span className={cx(PHRASE_BREAK[breakPhrasesFrom])}>
                  {phrase.split(" ").map((token, tokenIndex) => (
                    <Fragment key={tokenIndex}>
                      {tokenIndex > 0 ? " " : null}
                      {token.split(NBSP).map((word, wordIndex) => (
                        <Fragment key={wordIndex}>
                          {wordIndex > 0 ? NBSP : null}
                          <span data-word="">{word}</span>
                        </Fragment>
                      ))}
                    </Fragment>
                  ))}
                </span>
                {phraseIndex < phrases.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>
        ))}
      </span>
    </p>
  );
}
