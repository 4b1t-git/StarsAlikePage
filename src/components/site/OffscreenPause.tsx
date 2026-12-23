"use client";

import { useEffect } from "react";

/**
 * OffscreenPause: marks each section of the page (and the footer) with
 * `data-offscreen` while it is farther than a third of a screen from the
 * viewport. One rule in globals.css holds every CSS animation inside a marked
 * section, so the page only animates what can be seen. Renders nothing.
 * Without JavaScript nothing is marked and everything simply runs.
 */
export default function OffscreenPause() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
      },
      { rootMargin: "33% 0px" },
    );
    for (const section of document.querySelectorAll("main > section, body > footer")) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return null;
}
