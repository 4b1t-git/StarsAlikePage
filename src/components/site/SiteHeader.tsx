"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { asset } from "@/lib/assets";
import { BrandLogo } from "@/components/ui/BrandMark";
import PlayStoreButton from "@/components/ui/PlayStoreButton";
import { cx } from "@/components/ui/cx";

/**
 * SiteHeader: skip link plus the floating glass navigation island (S4).
 *
 * - Desktop: brand, section links with a scrollspy current state, compact
 *   Play button, all inside one detached pill.
 * - Mobile: brand, compact Play button and a hamburger whose two lines rotate
 *   into an X. It opens a screen filling glass overlay with staggered links,
 *   traps focus, closes on Escape and locks page scroll.
 *
 * Links point at `/#id` so the same header works on other routes. Sections
 * it tracks: every `main section[id]`; only the ids in NAV_LINKS highlight.
 */

export const NAV_LINKS = [
  { id: "funciones", label: "Funciones" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "premium", label: "Premium" },
  { id: "preguntas", label: "Preguntas" },
] as const;

type NavId = (typeof NAV_LINKS)[number]["id"];

const NAV_IDS = new Set<string>(NAV_LINKS.map((link) => link.id));
const MOBILE_MENU_ID = "menu-movil";
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
/** Staggered entrance for the overlay items (skill B7: delay-100, 150, 200…). */
const OVERLAY_DELAYS = ["delay-100", "delay-150", "delay-200", "delay-250", "delay-300"];

/**
 * Tracks the section being read: the first one (in page order) inside the zone
 * between the island's landing line (anchors land at 96px, see
 * scroll-padding-top) and 40% of the viewport. Short sections still register
 * right after a navigation jump.
 */
function useScrollspy(): NavId | null {
  const [active, setActive] = useState<NavId | null>(null);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );
    if (sections.length === 0) return;

    const crossing = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) crossing.add(entry.target.id);
          else crossing.delete(entry.target.id);
        }
        const current = sections.find((section) => crossing.has(section.id));
        setActive(
          current && NAV_IDS.has(current.id) ? (current.id as NavId) : null,
        );
      },
      { rootMargin: "-112px 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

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

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const active = useScrollspy();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const scrolled = useScrolled(sentinelRef);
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
          ? Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
              (node) => node.offsetParent !== null,
            )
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

      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4">
        <nav
          ref={islandRef}
          aria-label="Principal"
          className={cx(
            "pointer-events-auto mx-auto mt-6 flex w-max items-center gap-1 rounded-full p-2",
            "ring-1 ring-white/10 inset-shadow-glass backdrop-blur-xl backdrop-saturate-150",
            "transition-[background-color,box-shadow] duration-700 ease-fluid",
            scrolled || open ? "bg-surface-1/80 shadow-island" : "bg-canvas/40",
          )}
        >
          <a
            href={asset("/#inicio")}
            aria-label="Stars Alike, ir al inicio"
            onClick={open ? close : undefined}
            className="mr-1 flex rounded-full py-1 pr-3 pl-2 transition-opacity duration-300 ease-fluid hover:opacity-80"
          >
            <BrandLogo />
          </a>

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
                      current ? "text-fg" : "text-fg-secondary hover:text-fg",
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

          <PlayStoreButton size="compact" className="ml-1 hidden min-[360px]:inline-flex" />

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={MOBILE_MENU_ID}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => (open ? close() : setOpen(true))}
            className="relative flex size-9 items-center justify-center rounded-full text-fg transition-colors duration-300 ease-fluid hover:bg-white/8 active:scale-[0.98] md:hidden"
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
        </nav>
      </header>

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
        <nav aria-label="Menú" className="mt-8">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link, index) => (
              <li key={link.id}>
                <a
                  href={asset(`/#${link.id}`)}
                  onClick={close}
                  aria-current={active === link.id ? "true" : undefined}
                  className={cx(
                    "block py-2 text-3xl font-semibold tracking-tight",
                    "transition-[translate,opacity,color] duration-700 ease-fluid",
                    open ? OVERLAY_DELAYS[index] : "delay-0",
                    active === link.id ? "text-fg" : "text-fg-secondary hover:text-fg",
                    open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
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
