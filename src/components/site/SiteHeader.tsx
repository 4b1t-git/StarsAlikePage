"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { asset } from "@/lib/assets";
import { BrandLogo } from "@/components/ui/BrandMark";
import PlayStoreButton from "@/components/ui/PlayStoreButton";
import MobileDownloadBar from "./MobileDownloadBar";
import { cx } from "@/components/ui/cx";
import useScrollspy, { READING_LINE } from "./useScrollspy";

/**
 * SiteHeader: skip link plus the navigation (S4), one element in two states.
 *
 * - At the top of a page it is open: no surface, the brand on the page's left
 *   edge and the links and Play button on its right, over the hero's sky.
 * - Once the page scrolls it gathers into a compact glass pill in the centre.
 *   The pill leaves while the reader scrolls down and returns on the way up,
 *   so it never sits over what is being read. It also returns when the menu
 *   is open or anything inside it takes focus.
 * - Mobile: brand, compact Play button and a hamburger whose two lines rotate
 *   into an X. It opens a screen filling glass overlay with staggered links,
 *   traps focus, closes on Escape and locks page scroll.
 *
 * Without JavaScript it is always the pill (the noscript rule below), since
 * an open bar with no surface would sit unreadable over the page.
 *
 * Links point at `/#id` so the same header works on other routes. Sections
 * it tracks: every `main section[id]`; only the ids in NAV_LINKS highlight.
 */

const NAV_LINKS = [
  { id: "funciones", label: "Funciones" },
  { id: "premium", label: "Premium" },
  { id: "preguntas", label: "Preguntas" },
] as const;

const MOBILE_MENU_ID = "menu-movil";
const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
/** Staggered entrance for the overlay items (skill B7: delay-100, 150, 200…). */
const OVERLAY_DELAYS = [
  "delay-100",
  "delay-150",
  "delay-200",
  "delay-250",
  "delay-300",
];

/** True once the page has scrolled past its first 32px. */
function useScrolled(sentinel: RefObject<HTMLDivElement | null>) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const element = sentinel.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [sentinel]);

  return scrolled;
}

/** Scroll past which the pill may leave, and the travel that counts as a
 * change of direction (smaller moves are a resting thumb, not intent). */
const HIDE_AFTER = 480;
const DIRECTION_TRAVEL = 8;

/** True while the reader is moving down the page, past the first screen. One
 * passive listener, read once per frame. */
function useScrollingDown() {
  const [down, setDown] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      const travel = y - last;
      if (Math.abs(travel) < DIRECTION_TRAVEL) return;
      last = y;
      setDown(travel > 0 && y > HIDE_AFTER);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return down;
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const active = useScrollspy("main section[id]", READING_LINE);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const scrolled = useScrolled(sentinelRef);
  const scrollingDown = useScrollingDown();
  const pill = scrolled || open;
  const away = scrollingDown && scrolled && !open;
  const islandRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    // Release the scroll lock synchronously so a following anchor jump scrolls.
    document.documentElement.style.overflow = "";
    setOpen(false);
  }, []);

  // While open: lock scroll, trap focus in the island plus overlay, Escape closes.
  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const focusables = () =>
      [islandRef.current, overlayRef.current].flatMap((container) =>
        container
          ? Array.from(
              container.querySelectorAll<HTMLElement>(FOCUSABLE),
            ).filter((node) => node.offsetParent !== null)
          : [],
      );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const nodes = focusables();
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (!current || !nodes.includes(current)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      root.style.overflow = previousOverflow;
    };
  }, [open]);

  // The overlay only exists below the md breakpoint; close it when crossing up.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 48rem)");
    const onChange = () => {
      if (query.matches) close();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [close]);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only rounded-full bg-fg text-sm font-semibold text-canvas focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>

      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-8"
      />

      <noscript>
        <style>
          {
            ".site-nav{max-width:36rem!important;padding-inline:0.5rem!important}.site-nav-glass{opacity:1!important}"
          }
        </style>
      </noscript>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex w-full max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
          <nav
            ref={islandRef}
            aria-label="Principal"
            className={cx(
              // Below `md` everything in the bar is 44px tall, a thumb's target, and the
              // bar's own padding gives way so the pill keeps its height.
              "site-nav pointer-events-auto relative mt-6 flex w-full items-center justify-between gap-1 rounded-full py-2 max-md:py-1",
              // It leaves by sliding out, never by fading: opacity on the bar would
              // switch its glass off (no backdrop blur) for as long as the fade lasts.
              "transition-[max-width,padding,translate] duration-700 ease-fluid",
              "focus-within:translate-y-0",
              pill ? "max-w-84 px-2 md:max-w-xl" : "max-w-full px-0",
              away ? "-translate-y-32" : "translate-y-0",
            )}
          >
            {/* The pill's glass, on its own layer so it can fade in: the open
                bar has no surface at all. */}
            <span
              aria-hidden="true"
              className={cx(
                "site-nav-glass absolute inset-0 -z-10 rounded-full bg-surface-1/80 shadow-island ring-1 ring-white/10",
                "inset-shadow-glass backdrop-blur-xl backdrop-saturate-150",
                "transition-opacity duration-700 ease-fluid",
                pill ? "opacity-100" : "opacity-0",
              )}
            />

            <a
              href={asset("/#inicio")}
              aria-label="Stars Alike, ir al inicio"
              onClick={open ? close : undefined}
              className={cx(
                "flex items-center rounded-full py-1 pr-3 transition-[opacity,padding] duration-700 ease-fluid hover:opacity-80 max-md:min-h-11",
                pill ? "pl-2" : "pl-0",
              )}
            >
              <BrandLogo />
            </a>

            <div className="flex items-center gap-1">
              <ul className="hidden items-center gap-1 md:flex">
                {NAV_LINKS.map((link) => {
                  const current = active === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={asset(`/#${link.id}`)}
                        aria-current={current ? "true" : undefined}
                        className={cx(
                          "relative block rounded-full px-3 py-2 text-sm font-medium",
                          "transition-colors duration-300 ease-fluid",
                          current
                            ? "text-fg"
                            : "text-fg-secondary hover:text-fg",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cx(
                            "absolute inset-0 rounded-full bg-white/8 transition-opacity duration-700 ease-fluid",
                            current ? "opacity-100" : "opacity-0",
                          )}
                        />
                        <span className="relative">{link.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <PlayStoreButton
                size="compact"
                className="ml-1 hidden min-[360px]:inline-flex"
              />

              <button
                ref={toggleRef}
                type="button"
                aria-expanded={open}
                aria-controls={MOBILE_MENU_ID}
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                onClick={() => (open ? close() : setOpen(true))}
                className="relative flex size-11 items-center justify-center rounded-full text-fg transition-colors duration-300 ease-fluid hover:bg-white/8 active:scale-[0.98] md:hidden"
              >
                <span aria-hidden="true" className="relative block size-4">
                  <span
                    className={cx(
                      "absolute inset-x-0 top-0 bottom-0 m-auto h-0.5 rounded-full bg-current",
                      "transition-transform duration-700 ease-fluid",
                      open ? "rotate-45" : "-translate-y-1",
                    )}
                  />
                  <span
                    className={cx(
                      "absolute inset-x-0 top-0 bottom-0 m-auto h-0.5 rounded-full bg-current",
                      "transition-transform duration-700 ease-fluid",
                      open ? "-rotate-45" : "translate-y-1",
                    )}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <MobileDownloadBar show={away} />

      <div
        ref={overlayRef}
        id={MOBILE_MENU_ID}
        inert={!open}
        className={cx(
          "fixed inset-0 z-30 flex flex-col bg-black/80 px-6 pt-24 pb-12 backdrop-blur-3xl md:hidden",
          "transition-[opacity,visibility] duration-700 ease-fluid",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        {/* The current section wears the island's own pill, so the menu and
            the desktop links mark it the same way. */}
        <nav aria-label="Menú" className="mt-8">
          <ul className="flex flex-col items-start gap-2">
            {NAV_LINKS.map((link, index) => {
              const current = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={asset(`/#${link.id}`)}
                    onClick={close}
                    aria-current={current ? "true" : undefined}
                    className={cx(
                      "relative -mx-4 block rounded-full px-4 py-2 text-3xl font-semibold tracking-tight",
                      "transition-[translate,opacity,color] duration-700 ease-fluid",
                      open ? OVERLAY_DELAYS[index] : "delay-0",
                      current ? "text-fg" : "text-fg-secondary hover:text-fg",
                      open
                        ? "translate-y-0 opacity-100"
                        : "translate-y-12 opacity-0",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cx(
                        "absolute inset-0 rounded-full bg-white/8 transition-opacity duration-700 ease-fluid",
                        current ? "opacity-100" : "opacity-0",
                      )}
                    />
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          className={cx(
            "mt-auto transition-[translate,opacity] duration-700 ease-fluid",
            open ? OVERLAY_DELAYS[NAV_LINKS.length] : "delay-0",
            open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0",
          )}
        >
          <PlayStoreButton onClick={close} />
        </div>
      </div>
    </>
  );
}
