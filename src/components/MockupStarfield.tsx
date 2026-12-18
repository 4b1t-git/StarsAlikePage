"use client";

import { useEffect, useRef } from "react";

/**
 * The app's night sky (StarfieldBackground.kt) behind every Cosmos and Crema
 * screen: still, round stars that twinkle in place.
 *
 * Star params mirror the Kotlin source:
 *   radius    = rand()*2  + 0.5                physical pixels of the device
 *   baseAlpha = rand()*0.55 + 0.15
 *   speed     = rand()*0.0253 + 0.0046
 *   alpha(f)  = clamp(baseAlpha + sin(f*speed)*0.18, 0.05, 1)
 * where f is the ~60fps frame index (Kotlin: frameNanos / 16_666_667).
 *
 * The radius is the part that is easy to get wrong: it is in physical pixels,
 * so a star is 1 to 5 pixels across on a screen 1080 (phone) or 1920 (tablet)
 * pixels wide. Here it scales with the width the screen is drawn at, which
 * matches the captures at any size. Both themes use the same stars, only the
 * ink changes (the canvas draws with its own CSS `color`).
 */

type Star = {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  speed: number;
};

/** Physical width of the devices the captures come from. */
const TABLET_PIXELS = 1920;
const PHONE_PIXELS = 1080;

/** Stars the app draws: its height in dp times 70 over 150. */
const TABLET_STARS = 373;
const PHONE_STARS = 431;

/** A fixed seed, so a screen always shows the same sky. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createSky(count: number): Star[] {
  const random = seeded(20261126);
  return Array.from({ length: count }, () => ({
    x: random(),
    y: random(),
    radius: random() * 2 + 0.5,
    baseAlpha: random() * 0.55 + 0.15,
    speed: random() * 0.0253 + 0.0046,
  }));
}

export default function MockupStarfield({
  className,
  active = true,
  starCount,
  deviceWidth,
}: {
  className?: string;
  /** When false the field draws one still frame and never animates. Use it so
   * that at most one starfield animates at a time (S5). */
  active?: boolean;
  /** Stars in the sky. Defaults to the app's number for a tablet (landscape)
   * or a phone (portrait). */
  starCount?: number;
  /** Physical width in pixels of the screen this stands for, when it is not
   * the whole width of a phone or tablet (a cropped screen, for example). */
  deviceWidth?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const syncActivityRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    activeRef.current = active;
    syncActivityRef.current();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let pixel = 1;
    let stars: Star[] = [];
    let animationFrame = 0;
    let rafParity = 0;
    let frame = 0;
    let running = false;
    let colorFrame = 0;
    let onscreen = false;
    let visible = true;
    let color = "rgb(255 255 255)";

    const updateColor = () => {
      color = getComputedStyle(canvas).color || color;
    };
    updateColor();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const landscape = width >= height;
      pixel = width / (deviceWidth ?? (landscape ? TABLET_PIXELS : PHONE_PIXELS));
      // Created once: resizing stretches the same sky instead of dealing another.
      if (!stars.length && width > 0 && height > 0) {
        stars = createSky(starCount ?? (landscape ? TABLET_STARS : PHONE_STARS));
      }
    };

    const draw = (f: number) => {
      colorFrame += 1;
      if (colorFrame % 8 === 0) updateColor();
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      for (const star of stars) {
        ctx.globalAlpha = Math.min(
          1,
          Math.max(0.05, star.baseAlpha + Math.sin(f * star.speed) * 0.18),
        );
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.radius * pixel, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!running) return;
      rafParity += 1;
      if (rafParity % 2 === 0) {
        draw(frame);
        frame += 2;
      }
      animationFrame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reducedMotion || running || !onscreen || !visible || !activeRef.current) return;
      running = true;
      draw(frame);
      animationFrame = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    const syncActivity = () => {
      if (onscreen && visible && activeRef.current) start();
      else stop();
    };
    syncActivityRef.current = syncActivity;

    // Resizing clears the bitmap, so every resize repaints the current frame;
    // a still field (reduced motion or inactive) keeps that frame as is.
    const repaint = () => {
      resize();
      updateColor();
      draw(reducedMotion ? 0 : frame);
    };
    const resizeObserver = new ResizeObserver(() => {
      if (onscreen) repaint();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        onscreen = entries[0]?.isIntersecting ?? true;
        if (onscreen) {
          repaint();
        } else {
          stop();
          // Off screen the bitmap is released.
          canvas.width = 1;
          canvas.height = 1;
        }
        syncActivity();
      },
      { rootMargin: "120px" },
    );
    intersectionObserver.observe(canvas);

    const onVisibility = () => {
      visible = !document.hidden;
      syncActivity();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      syncActivityRef.current = () => undefined;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [deviceWidth, starCount]);

  return (
    <canvas ref={canvasRef} width={1} height={1} aria-hidden="true" className={className} />
  );
}
