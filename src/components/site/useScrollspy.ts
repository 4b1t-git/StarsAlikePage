"use client";

import { ANCHOR_EVENT } from "./CleanAnchors";
import { useEffect, useState } from "react";
import { FOOTER_ID } from "@/lib/site";

/**
 * Where a section counts as "being read", as an IntersectionObserver
 * rootMargin. The section being read is the first one, in page order, that
 * crosses it.
 *
 * READING_ZONE suits a document of short sections (the privacy policy): the
 * band between the island's landing line (anchors land at 96px, see
 * scroll-padding-top) and 40% of the viewport, so a short section still
 * registers right after a jump to it.
 *
 * READING_LINE suits a page of tall sections (the home page): a thin line at
 * a third of the viewport. A section is marked once its content reaches the
 * middle of the reader's view, not while the previous section's last empty
 * padding still lingers under the navigation.
 */
const READING_ZONE = "-112px 0px -60% 0px";
export const READING_LINE = "-33% 0px -66% 0px";

/**
 * useScrollspy: id of the section being read, or null. Shared by the
 * navigation island (SiteHeader) and the policy index (PolicyIndex).
 *
 * The last sections of a page may be unable to scroll as high as the reading
 * zone: once the site footer (FOOTER_ID) shows whole, the section named in the
 * address wins if it is on screen (CleanAnchors remembers it, since the address
 * itself is kept clean), so the link a reader just followed is the
 * one that is marked.
 *
 *   const reading = useScrollspy("main section[id]", READING_LINE);
 */
export default function useScrollspy(
  selector: string,
  rootMargin: string = READING_ZONE,
): string | null {
  const [reading, setReading] = useState<string | null>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (sections.length === 0) return;

    const crossing = new Set<Element>();
    let atEnd = false;

    const update = () => {
      const linked = atEnd
        ? sections.find((section) => section.id === document.documentElement.dataset.anchor)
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
      { rootMargin, threshold: 0 },
    );
    sections.forEach((section) => zone.observe(section));

    const end = new IntersectionObserver(
      ([entry]) => {
        atEnd = entry.intersectionRatio > 0.95;
        update();
      },
      { threshold: [0, 0.95] },
    );
    const footer = document.getElementById(FOOTER_ID);
    if (footer) end.observe(footer);

    window.addEventListener(ANCHOR_EVENT, update);
    return () => {
      zone.disconnect();
      end.disconnect();
      window.removeEventListener(ANCHOR_EVENT, update);
    };
  }, [selector, rootMargin]);

  return reading;
}
