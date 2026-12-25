"use client";

import { useEffect, useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import PlayStoreButton from "@/components/ui/PlayStoreButton";
import { cx } from "@/components/ui/cx";

/**
 * MobileDownloadBar: on a phone, the page's one action kept within reach of
 * the thumb. Reading down the page the header slides away, and this bar takes
 * its place at the bottom edge; scrolling back up brings the header (and its
 * own download button) back and sends this one away, so there is never more
 * than one on screen. It also stays away while one of the page's own download
 * buttons is in view, and on pages that have none (the privacy policy).
 *
 * `show` is the header's "away" state. Rendered by SiteHeader, below `md`
 * only. It leaves by sliding, never by fading: opacity would switch its glass
 * off for as long as the fade lasts.
 */
export default function MobileDownloadBar({ show }: { show: boolean }) {
  const actionInView = usePrimaryActionInView();
  const shown = show && !actionInView;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-4 md:hidden">
      <div
        inert={!shown}
        className={cx(
          "pointer-events-auto relative isolate flex w-full max-w-84 items-center justify-between gap-3 rounded-full py-1 pr-1 pl-3",
          "transition-[translate] duration-700 ease-fluid",
          shown ? "translate-y-0" : "translate-y-32",
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-full bg-surface-1/80 shadow-island ring-1 ring-white/10 inset-shadow-glass backdrop-blur-xl backdrop-saturate-150"
        />
        <span className="flex min-w-0 items-center gap-2 text-fg">
          <BrandMark className="size-7 shrink-0" />
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold">Stars Alike</span>
            <span className="truncate text-xs text-fg-secondary">Gratis para escribir</span>
          </span>
        </span>
        <PlayStoreButton size="compact" />
      </div>
    </div>
  );
}

/** True while one of the page's own download buttons is on screen, and on a
 * page that has none. */
function usePrimaryActionInView() {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const targets = document.querySelectorAll("main [data-play-cta]");
    if (!targets.length) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setInView(visible.size > 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return inView;
}
