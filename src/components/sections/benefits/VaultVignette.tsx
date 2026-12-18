"use client";

import { useEffect, useRef, useState } from "react";
import { Fingerprint } from "@phosphor-icons/react";
import { cx } from "@/components/ui/cx";

/*
 * Vault vignette (Benefits row 3, "Solo para ti"): a page kept in the vault,
 * as the app shows it. The sheet is the app's own paper (its grain, the serif
 * title in italics, the accent strip of a page in the gallery) and the veil is
 * the app's too, ported from VaultSpoilerModifier.kt: the writing is replaced
 * by a matrix of small ink dots, one wandering in each cell where there is
 * text, and on unlocking the dots dissolve into the words in 500ms
 * (FastOutSlowIn). A while later the page veils itself again, as the app does
 * after its own wait.
 *
 * The loop: veiled → the fingerprint is pressed and sends out a ring → the
 * page opens and can be read → it veils again. It runs only on screen and
 * with motion welcome; with reduced motion it rests veiled, the dots still.
 * Without JavaScript there is no canvas for the dots, so the writing rests
 * under a blur instead.
 *
 * The scene keeps the 16:10 proportion of the tablet scenes around it. The
 * paper is a container: its type and spacing are fractions of its own width,
 * so the sheet is the same drawing from a phone column to the desktop scene.
 */

const PRIVATE_PAGE = {
  title: "Lo que no le dije a nadie",
  paragraphs: [
    "Hoy renuncié. Nadie lo sabe todavía y me gusta que por una noche sea solo mío.",
    "Tengo miedo y también ganas. Mañana lo cuento; hoy lo escribo aquí, donde nadie más lo lee.",
    "Si sale mal, por lo menos lo intenté con las manos limpias.",
  ],
};

/** Material lock glyphs, as the app's page panel uses them. */
const LOCK =
  "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2s2 .9 2 2s-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1c1.71 0 3.1 1.39 3.1 3.1v2z";
const LOCK_OPEN =
  "M12 17c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1c1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z";

/* ── The veil (VaultSpoilerModifier.kt) ────────────────────────────────── */

/** The side of a dot's cell, in CSS px. */
const CELL = 4.5;
/** One turn of the dots' wandering, in ms. */
const TURN_MS = 9000;
/** Share of the cells over a line of writing that hold a dot: about what the
 *  app's test for ink under the dot's centre lets through. */
const INK_SHARE = 0.55;

/** The shader's hash: a cell to a number in [0, 1). */
function hash(x: number, y: number): number {
  const fract = (value: number) => value - Math.floor(value);
  let a = fract(x * 0.1031);
  let b = fract(y * 0.1031);
  let c = fract(x * 0.1031);
  const dot = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33);
  a += dot;
  b += dot;
  c += dot;
  return fract((a + b) * c);
}

type Dot = { x: number; y: number; r: number; phaseX: number; phaseY: number; gray: number };

/** One dot for each cell whose centre lies on a line of the page's writing. */
function layDots(paper: HTMLElement, writing: HTMLElement): Dot[] {
  const origin = paper.getBoundingClientRect();
  const lines: DOMRect[] = [];
  const walker = document.createTreeWalker(writing, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    range.selectNodeContents(node);
    lines.push(...range.getClientRects());
  }

  const dots: Dot[] = [];
  for (const line of lines) {
    // The letters sit in the middle of their line box.
    const top = line.top - origin.top + line.height * 0.2;
    const bottom = line.bottom - origin.top - line.height * 0.2;
    const left = line.left - origin.left;
    const right = line.right - origin.left;
    for (let row = Math.floor(top / CELL); row * CELL < bottom; row++) {
      for (let column = Math.floor(left / CELL); column * CELL < right; column++) {
        if (hash(column + 31.7, row + 12.3) > INK_SHARE) continue;
        const x = (column + 0.15 + hash(column, row) * 0.7) * CELL;
        const y = (row + 0.15 + hash(column + 17.3, row + 5.1) * 0.7) * CELL;
        if (x < left || x > right || y < top || y > bottom) continue;
        dots.push({
          x,
          y,
          r: (0.14 + hash(column + 3.7, row + 11.9) * 0.18) * CELL,
          phaseX: hash(column + 1.7, row + 9.3) * Math.PI * 2,
          phaseY: hash(column + 4.2, row + 2.1) * Math.PI * 2,
          gray: Math.round((0.07 + hash(column + 7.3, row + 2.9) * 0.13) * 255),
        });
      }
    }
  }
  return dots;
}

function drawDots(ctx: CanvasRenderingContext2D, dots: Dot[], width: number, height: number, time: number) {
  ctx.clearRect(0, 0, width, height);
  for (const dot of dots) {
    ctx.fillStyle = `rgb(${dot.gray} ${dot.gray} ${dot.gray})`;
    ctx.beginPath();
    ctx.arc(
      dot.x + Math.sin(time + dot.phaseX) * 0.18 * CELL,
      dot.y + Math.cos(time + dot.phaseY) * 0.18 * CELL,
      dot.r,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
}

/* ── The loop ──────────────────────────────────────────────────────────── */

type Phase = "veiled" | "pressing" | "open";

/** How long each phase lasts, in ms. */
const HOLD: Record<Phase, number> = { veiled: 3400, pressing: 520, open: 5600 };
const NEXT: Record<Phase, Phase> = { veiled: "pressing", pressing: "open", open: "veiled" };

export default function VaultVignette() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const writingRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // `ready` turns the no JavaScript blur into the app's veil of dots.
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<Phase>("veiled");
  const [playing, setPlaying] = useState(false);
  const open = phase === "open";

  // Play only while on screen, and only when motion is welcome.
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver(
      ([entry]) => setPlaying(entry.isIntersecting && motion.matches),
      { threshold: 0.4 },
    );
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setPhase(NEXT[phase]), HOLD[phase]);
    return () => window.clearTimeout(timer);
  }, [playing, phase]);

  // The dots: laid over the lines of the writing, wandering while the page is
  // veiled. Once it is open and the dots have dissolved, nothing is drawn.
  useEffect(() => {
    const paper = paperRef.current;
    const writing = writingRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!paper || !writing || !canvas || !ctx) return;

    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const lay = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = paper.clientWidth;
      height = paper.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = layDots(paper, writing);
      drawDots(ctx, dots, width, height, 0);
      setReady(true);
    };
    const resize = new ResizeObserver(lay);
    resize.observe(paper);
    void document.fonts?.ready.then(lay);

    if (playing && !open) {
      const tick = (now: number) => {
        drawDots(ctx, dots, width, height, ((now % TURN_MS) / TURN_MS) * Math.PI * 2);
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }
    return () => {
      resize.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [playing, open]);

  return (
    <div
      ref={sceneRef}
      role="img"
      aria-label="Una página guardada en la bóveda: su texto aparece velado por puntos de tinta, se abre con tu huella y vuelve a velarse."
      className="relative isolate aspect-16/10 overflow-hidden rounded-3xl bg-surface-1 ring-1 ring-line lg:rounded-4xl"
    >
      <DotGrid />

      {/* The stack: two sheets of the notebook peek out behind the page in
          the vault, which runs off the bottom edge. */}
      <div className="@container absolute top-[14%] left-1/2 w-[58%] -translate-x-1/2 sm:w-1/2">
        <span
          aria-hidden="true"
          className="paper-grain absolute inset-x-[9%] -top-[5cqw] h-full rounded-[3cqw] opacity-35"
        />
        <span
          aria-hidden="true"
          className="paper-grain absolute inset-x-[4.5%] -top-[2.5cqw] h-full rounded-[3cqw] opacity-60"
        />

        <div
          ref={paperRef}
          className="device-render paper-grain relative aspect-4/5 overflow-hidden rounded-[3cqw] shadow-device-front"
        >
          <span
            aria-hidden="true"
            className="absolute top-[4cqw] bottom-[4cqw] left-0 w-[1cqw] rounded-r-[1cqw] bg-star"
          />

          {/* The writing. Before the veil is ready it rests under a blur. */}
          <div
            ref={writingRef}
            className={cx(
              "px-[8cqw] pt-[9cqw] font-serif text-paper-ink transition-[opacity,filter] duration-500 ease-app",
              !ready && "blur-xs",
              ready && (open ? "opacity-100" : "opacity-0"),
            )}
          >
            <p className="px-[6cqw] text-center text-[6.6cqw] leading-[1.15] font-light italic">
              {PRIVATE_PAGE.title}
            </p>
            <span aria-hidden="true" className="mt-[5cqw] mb-[4.5cqw] block h-px bg-paper-rule/70" />
            {PRIVATE_PAGE.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[4.1cqw] leading-[1.7] text-pretty">
                {paragraph}
              </p>
            ))}
          </div>

          {/* The veil: ink dots where the writing is, dissolving as it opens. */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cx(
              "pointer-events-none absolute inset-0 size-full transition-opacity duration-500 ease-app",
              open ? "opacity-0" : "opacity-90",
            )}
          />

          {/* The page's lock, in its corner: closed, and open while it is read. */}
          <span className="absolute top-[4.5cqw] right-[4.5cqw] flex size-[8cqw] items-center justify-center">
            {[LOCK, LOCK_OPEN].map((d) => {
              const shown = (d === LOCK_OPEN) === open;
              return (
                <svg
                  key={d}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className={cx(
                    "absolute size-[5cqw] fill-current transition-[opacity,transform] duration-500 ease-spring",
                    d === LOCK_OPEN ? "text-star" : "text-paper-ink-soft/55",
                    shown ? "scale-100 opacity-100" : "scale-50 opacity-0",
                  )}
                >
                  <path d={d} />
                </svg>
              );
            })}
          </span>
        </div>
      </div>

      {/* Fingerprint seal, centred on the visible part of the page. It is
          pressed, sends out a ring and gives way while the page is open. */}
      <div className="absolute top-[62%] left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <span
          aria-hidden="true"
          className={cx(
            "absolute size-24 rounded-full ring-1 ring-accent/60 md:size-40",
            phase === "veiled" && "scale-75 opacity-0",
            phase === "pressing" && "scale-75 opacity-90",
            open && "scale-125 opacity-0 transition-[opacity,transform] duration-1000 ease-fluid",
          )}
        />
        <span
          className={cx(
            "relative flex items-center justify-center transition-[opacity,transform] ease-spring",
            phase === "veiled" && "scale-100 opacity-100 duration-700",
            phase === "pressing" && "scale-90 opacity-100 duration-200",
            open && "scale-75 opacity-0 duration-500",
          )}
        >
          <span aria-hidden="true" className="absolute size-20 rounded-full ring-1 ring-accent/20 md:size-32" />
          <span className="relative flex size-14 items-center justify-center rounded-full bg-canvas ring-1 ring-accent/50 shadow-glow md:size-20">
            <Fingerprint aria-hidden="true" className="size-8 text-accent md:size-10" />
          </span>
        </span>
      </div>
    </div>
  );
}

function DotGrid() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full text-white/10">
      <defs>
        <pattern id="vault-dot-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="0.75" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#vault-dot-grid)" />
    </svg>
  );
}
