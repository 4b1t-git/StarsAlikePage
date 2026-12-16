"use client";

import { useEffect, useRef, useState } from "react";
import { AppIcon } from "@/components/ui/DeviceFrame";
import { cx } from "@/components/ui/cx";

/**
 * LiveSlashBlock: the block being written in the editor, playing on a loop
 * while it is on screen, as someone would use it in the app:
 *
 *   the empty block with its hint → `/` opens the command menu → `h2` picks
 *   Encabezado 2 → the menu closes and a heading is typed → it rests, clears
 *   and starts again.
 *
 * It goes inside the paper of an EditorMockup layout (`block`), in the app's
 * dp. Without JavaScript, with reduced motion and before it starts, it rests
 * on the `/` with the menu open. While the `/` goes down it sets
 * `data-key-down` on the nearest `[data-editor-scene]`, so a Keycap in the
 * scene is pressed by the same clock (globals.css, 1b).
 */

/** Material icons of the commands, as path data on a 24 unit grid. */
const ICON = {
  title: "M5 4v3h5.5v12h3V7H19V4z",
  bullets:
    "M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5s1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5zM4 4.5c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5S5.5 6.83 5.5 6S4.83 4.5 4 4.5zM4 16.5c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5s1.5-.68 1.5-1.5s-.67-1.5-1.5-1.5zM7 19h14v-2L7 17v2zM7 13h14v-2L7 11v2zM7 5v2h14L21 5L7 5z",
  numbers:
    "M2 17h2v.5L3 17.5v1h1v.5L2 19v1h3v-4L2 16v1zM3 8h1L4 4L2 4v1h1v3zM2 11h1.8L2 13.1v.9h3v-1L3.2 13L5 10.9L5 10L2 10v1zM7 5v2h14L21 5L7 5zM7 19h14v-2L7 17v2zM7 13h14v-2L7 11v2z",
} as const;

/**
 * Commands of the `/` menu, in the app's order. The rest (quote, rule, code,
 * paragraph, checkbox, date, time, link, image, columns) are a scroll away.
 */
const COMMANDS = [
  { trigger: "h1", label: "Encabezado 1", icon: ICON.title },
  { trigger: "h2", label: "Encabezado 2", icon: ICON.title },
  { trigger: "h3", label: "Encabezado 3", icon: ICON.title },
  { trigger: "lista", label: "Lista", icon: ICON.bullets },
  { trigger: "numerada", label: "Lista numerada", icon: ICON.numbers },
] as const;

const PICKED = "h2";
const HEADING = "Lo que me llevo";

type Frame = {
  /** What the block shows. */
  kind: "hint" | "command" | "heading" | "clearing";
  /** Characters typed so far: of the command after `/`, or of the heading. */
  typed: number;
  /** How long the frame stays, in ms. */
  hold: number;
};

const FRAMES: Frame[] = [
  { kind: "hint", typed: 0, hold: 1500 },
  { kind: "command", typed: 0, hold: 1100 },
  { kind: "command", typed: 1, hold: 320 },
  { kind: "command", typed: 2, hold: 950 },
  { kind: "heading", typed: 0, hold: 420 },
  ...Array.from(HEADING, (_, index) => ({
    kind: "heading" as const,
    typed: index + 1,
    hold: index === HEADING.length - 1 ? 2600 : HEADING[index] === " " ? 130 : 78,
  })),
  { kind: "clearing", typed: HEADING.length, hold: 520 },
];

/** The frame shown at rest: the `/` typed, the menu open. */
const REST = 1;

function Caret({ blink = false }: { blink?: boolean }) {
  return (
    <span
      className={cx(
        "mx-[1px] inline-block h-[20px] w-[2px] translate-y-[4px] bg-star",
        blink && "caret-blink",
      )}
    />
  );
}

export default function LiveSlashBlock({
  rows = COMMANDS.length,
}: {
  /** Commands the menu shows, for a screen too short for all five. */
  rows?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(REST);
  const [playing, setPlaying] = useState(false);

  // Play only while on screen, and only when motion is welcome.
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPlaying(entry.isIntersecting),
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Each frame waits its hold, then gives way to the next. It pauses where it
  // is when it leaves the screen and goes on from there when it returns.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % FRAMES.length),
      FRAMES[index].hold,
    );
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  const frame = FRAMES[index];
  const slashDown = playing && frame.kind === "command" && frame.typed === 0;

  useEffect(() => {
    const scene = ref.current?.closest("[data-editor-scene]");
    if (!scene || !slashDown) return;
    scene.setAttribute("data-key-down", "");
    const timer = window.setTimeout(() => scene.removeAttribute("data-key-down"), 240);
    return () => {
      window.clearTimeout(timer);
      scene.removeAttribute("data-key-down");
    };
  }, [slashDown]);

  const menuOpen = frame.kind === "command";
  const picked = menuOpen && frame.typed === PICKED.length;

  return (
    <div ref={ref} className="relative">
      <div
        className={cx(
          "transition-opacity duration-500 ease-fluid",
          frame.kind === "clearing" ? "opacity-0" : "opacity-100",
        )}
      >
        {frame.kind === "hint" ? (
          <p>
            <Caret blink />
            <span className="text-paper-ink-soft/31">Escribe aquí o usa &quot;/&quot; para comandos…</span>
          </p>
        ) : null}
        {frame.kind === "command" ? (
          <p>
            /{PICKED.slice(0, frame.typed)}
            <Caret blink={frame.typed === 0} />
          </p>
        ) : null}
        {frame.kind === "heading" || frame.kind === "clearing" ? (
          <p className="pt-[8px] text-[22px] leading-[30px] font-semibold">
            {HEADING.slice(0, frame.typed)}
            <Caret blink={frame.typed === 0 || frame.typed === HEADING.length} />
          </p>
        ) : null}
      </div>

      <div
        aria-hidden="true"
        className={cx(
          "absolute top-[34px] -left-[8px] z-10 w-[min(420px,100%+16px)] origin-top-left overflow-hidden rounded-[16px] border-[0.5px] border-star/22 bg-[#0e0e14] pt-[6px] pb-[8px] font-sans leading-[normal] text-mockup-ink shadow-[0_18px_40px_-12px_rgb(0_0_0/0.55)]",
          "transition-[opacity,transform] duration-500 ease-spring",
          menuOpen ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
        )}
      >
        <div className="flex items-center border-b-[0.5px] border-mockup-ink/7 pt-[6px] pr-[14px] pb-[8px] pl-[16px]">
          <span className="text-[12px] text-star">✦</span>
          <span className="ml-[8px] font-pixel text-[12px] tracking-[3px] text-star">COMANDOS</span>
          <span className="ml-auto text-[10px] text-mockup-ink/30">escribe para filtrar</span>
        </div>
        <p className="pt-[12px] pr-[14px] pb-[4px] pl-[16px] font-pixel text-[11px] tracking-[2.5px] text-star/70">
          FORMATO
        </p>
        {COMMANDS.slice(0, rows).map(({ trigger, label, icon }) => {
          const selected = picked && trigger === PICKED;
          return (
            <div
              key={trigger}
              className={cx(
                "mx-[8px] my-[2px] flex items-center gap-[12px] rounded-[10px] px-[8px] py-[6px] transition-colors duration-200 ease-fluid",
                selected ? "bg-star/12" : "bg-transparent",
              )}
            >
              <span
                className={cx(
                  "flex size-[32px] shrink-0 items-center justify-center rounded-[8px] border-[0.5px] transition-colors duration-200 ease-fluid",
                  selected
                    ? "border-star/45 bg-star/14 text-star"
                    : "border-mockup-ink/10 bg-mockup-ink/5 text-mockup-ink/78",
                )}
              >
                <AppIcon d={icon} size={17} />
              </span>
              <span className="text-[14px] text-mockup-ink/90">{label}</span>
              <span
                className={cx(
                  "ml-auto font-pixel text-[11px] tracking-[0.5px] transition-colors duration-200 ease-fluid",
                  selected ? "text-star" : "text-mockup-ink/32",
                )}
              >
                /{trigger}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
