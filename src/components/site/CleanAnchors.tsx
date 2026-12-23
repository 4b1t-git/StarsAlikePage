"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Keeps the address clean. Links to a section stay real links (`#premium`,
 * `/#premium`), so they work without JavaScript and can be shared, but
 * following one scrolls to the section without writing the fragment into the
 * address, and an address that arrives with a fragment loses it once the page
 * has gone there.
 *
 * The section last gone to is kept in `data-anchor` on the root and announced
 * with an `anchorchange` event, for the scrollspy.
 */

export const ANCHOR_EVENT = "anchorchange";

const samePage = (a: string, b: string) => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");

function remember(id: string) {
  document.documentElement.dataset.anchor = id;
  window.dispatchEvent(new Event(ANCHOR_EVENT));
}

/** Drops the fragment from the address, keeping the history entry and its state. */
function forgetFragment() {
  if (!window.location.hash) return;
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (id) remember(id);
  window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
}

export default function CleanAnchors() {
  const pathname = usePathname();

  // An address that came with a fragment: the page has scrolled to it by now.
  useEffect(() => {
    forgetFragment();
  }, [pathname]);

  useEffect(() => {
    const follow = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || !url.hash || url.search !== window.location.search) return;
      if (!samePage(url.pathname, window.location.pathname)) return;
      const id = decodeURIComponent(url.hash.slice(1));
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      // The stylesheet decides how: smooth, or at once under reduced motion,
      // and stopping short of the floating header.
      target.scrollIntoView({ block: "start" });
      // Focus follows, as it does with a fragment, so the keyboard continues there.
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      remember(id);
    };
    document.addEventListener("click", follow);
    window.addEventListener("hashchange", forgetFragment);
    return () => {
      document.removeEventListener("click", follow);
      window.removeEventListener("hashchange", forgetFragment);
    };
  }, []);

  return null;
}
