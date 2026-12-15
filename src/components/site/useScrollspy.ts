"use client";

import { useEffect, useState } from "react";

/**
 * useScrollspy: id of the section being read, or null. Shared by the
 * navigation island (SiteHeader) and the policy index (PolicyIndex).
 *
 * The section being read is the first one, in page order, inside the zone
 * between the island's landing line (anchors land at 96px, see
 * scroll-padding-top) and 40% of the viewport, so short sections still
 * register right after a navigation jump. The last sections of a page may be
 * unable to scroll that high: once the footer shows whole, the section named
 * in the address wins if it is on screen, so the link a reader just followed
 * is the one that is marked.
 *
 *   const reading = useScrollspy("main section[id]");
 */
export default function useScrollspy(selector: string): string | null {
  const [reading, setReading] = useState<string | null>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (sections.length === 0) return;

    const crossing = new Set<Element>();
    let atEnd = false;

    const update = () => {
      const linked = atEnd
        ? sections.find((section) => `#${section.id}` === window.location.hash)
        : undefined;
      const current =
        linked && linked.getBoundingClientRect().top > 0
          ? linked
          : sections.find((section) => crossing.has(section));
      setReading(current?.id ?? null);
    };

    const zone = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) crossing.add(entry.target);
          else crossing.delete(entry.target);
        }
        update();
      },
      { rootMargin: "-112px 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((section) => zone.observe(section));

    const end = new IntersectionObserver(
      ([entry]) => {
        atEnd = entry.intersectionRatio > 0.95;
        update();
      },
      { threshold: [0, 0.95] },
    );
    const footer = document.querySelector("body > footer");
    if (footer) end.observe(footer);

    window.addEventListener("hashchange", update);
    return () => {
      zone.disconnect();
      end.disconnect();
      window.removeEventListener("hashchange", update);
    };
  }, [selector]);

  return reading;
}
