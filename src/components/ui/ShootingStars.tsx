"use client";

import { useEffect, useRef } from "react";
import { cx } from "./cx";

/**
 * ShootingStars: the app's occasional meteors, ported from its
 * ShootingStarsLayer.kt (the Ambient look every main screen carries): a rare,
 * quick turquoise dash that enters from a random edge and crosses to the
 * opposite one in a straight line. Same numbers as the app: one meteor at a
 * time, the next 18 to 32 seconds after the last, 2 to 3.5 px per frame at
 * 60fps times five, a tail of five positions, a halo six thicknesses wide and
 * a core 1.6 wide under one gradient (nothing at the tail, the accent at 58%,
 * ink at the head), a soft dot on the head, light added to the sky, all at 45%.
 *
 * The one difference: the first meteor comes a few seconds after the sky is
 * first seen, so a visitor does not have to wait half a minute for it.
 *
 * Decorative. It draws nothing with reduced motion, sleeps between meteors
 * (no frame loop on an empty sky, as in the app) and stops while off screen.
 */

const ACCENT = "64 224 208";
const INK = "255 255 255";

const OPACITY = 0.45;
const SPEED_SCALE = 5;
const TRAIL_POINTS = 5;
const GLOW_WIDTH = 6;
const CORE_WIDTH = 1.6;
const SPAWN_BASE_MS = 18_000;
const SPAWN_SPREAD_MS = 14_000;
const FIRST_MIN_MS = 2_500;
const FIRST_SPREAD_MS = 2_500;
/** A meteor is gone once it is this far past an edge. */
const OVERSHOOT = 200;

type Meteor = { x: number; y: number; vx: number; vy: number; thickness: number };

/** Enters 50px outside a random edge, aimed at a random point of the opposite one. */
function spawn(w: number, h: number): Meteor {
  const side = Math.floor(Math.random() * 4);
  const [sx, sy, tx, ty] = [
    [Math.random() * w, -50, Math.random() * w, h + 50],
    [w + 50, Math.random() * h, -50, Math.random() * h],
    [Math.random() * w, h + 50, Math.random() * w, -50],
    [-50, Math.random() * h, w + 50, Math.random() * h],
  ][side];
  const angle = Math.atan2(ty - sy, tx - sx);
  const speed = (Math.random() * 1.5 + 2) * SPEED_SCALE;
  return {
    x: sx,
    y: sy,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    thickness: Math.random() * 1.5 + 0.5,
  };
}

function draw(ctx: CanvasRenderingContext2D, meteor: Meteor, travelled: number) {
  // The tail is the last five positions at 60fps: four steps behind the head.
  const steps = Math.min(TRAIL_POINTS - 1, travelled);
  if (steps <= 0) return;
  const tailX = meteor.x - meteor.vx * steps;
  const tailY = meteor.y - meteor.vy * steps;

  const trail = ctx.createLinearGradient(tailX, tailY, meteor.x, meteor.y);
  trail.addColorStop(0, `rgb(${ACCENT} / 0)`);
  trail.addColorStop(0.58, `rgb(${ACCENT} / 0.9)`);
  trail.addColorStop(1, `rgb(${INK})`);

  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  ctx.strokeStyle = trail;
  for (const [width, alpha] of [
    [GLOW_WIDTH, 0.4 * OPACITY],
    [CORE_WIDTH, OPACITY],
  ]) {
    ctx.globalAlpha = alpha;
    ctx.lineWidth = meteor.thickness * width;
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(meteor.x, meteor.y);
    ctx.stroke();
  }

  const radius = Math.max(meteor.thickness * 3.2, 3);
  const head = ctx.createRadialGradient(meteor.x, meteor.y, 0, meteor.x, meteor.y, radius);
  head.addColorStop(0, `rgb(${INK} / ${0.9 * OPACITY})`);
  head.addColorStop(1, `rgb(${INK} / 0)`);
  ctx.globalAlpha = 1;
  ctx.fillStyle = head;
  ctx.beginPath();
  ctx.arc(meteor.x, meteor.y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export default function ShootingStars({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

    let width = 0;
    let height = 0;
    let visible = false;
    let timer = 0;
    let frame = 0;
    let first = true;

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    });
    resize.observe(canvas);

    function stop() {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
      timer = 0;
      frame = 0;
      ctx?.clearRect(0, 0, width, height);
    }

    function fly() {
      const meteor = spawn(width, height);
      let last = 0;
      let travelled = 0;
      const tick = (now: number) => {
        // Refresh rate independent: steps of a 60fps frame, capped at four.
        const step = last === 0 ? 1 : Math.min(((now - last) / 1000) * 60, 4);
        last = now;
        meteor.x += meteor.vx * step;
        meteor.y += meteor.vy * step;
        travelled += step;
        ctx?.clearRect(0, 0, width, height);
        const gone =
          meteor.x < -OVERSHOOT || meteor.x > width + OVERSHOOT || meteor.y < -OVERSHOOT || meteor.y > height + OVERSHOOT;
        if (gone) {
          frame = 0;
          wait();
          return;
        }
        if (ctx) draw(ctx, meteor, travelled);
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }

    function wait() {
      const delay = first
        ? FIRST_MIN_MS + Math.random() * FIRST_SPREAD_MS
        : SPAWN_BASE_MS + Math.random() * SPAWN_SPREAD_MS;
      first = false;
      timer = window.setTimeout(() => {
        timer = 0;
        if (width > 0) fly();
        else wait();
      }, delay);
    }

    function sync() {
      const run = visible && motion.matches && !document.hidden;
      if (run && !timer && !frame) wait();
      else if (!run) stop();
    }

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    seen.observe(canvas);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      stop();
      resize.disconnect();
      seen.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={cx("pointer-events-none", className)} />;
}
