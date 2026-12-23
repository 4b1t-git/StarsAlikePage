"use client";

import { fastOutSlowIn } from "@/lib/easing";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Fingerprint } from "@phosphor-icons/react";
import { cx } from "@/components/ui/cx";

/*
 * Vault vignette (Benefits row 3, "Solo para ti"): a page kept in the vault,
 * as the app shows it. The sheet is the app's own paper (its grain, the serif
 * title in italics, the accent strip of a page in the gallery) and the veil is
 * the app's too, ported from VaultSpoilerModifier.kt: the writing turns into
 * ink dust, fine particles that float where the words were, and on unlocking
 * the dust lifts while the writing comes into focus (600ms, FastOutSlowIn).
 * Locking is immediate, as in the app.
 *
 * The loop: veiled → the fingerprint is pressed and sends out a ring → the
 * page opens and can be read → it veils again. It runs only on screen and
 * with motion welcome; with reduced motion it rests veiled, the dust still.
 * Without JavaScript or WebGL the writing rests under a blur instead.
 *
 * The scene keeps the 16:10 proportion of the tablet scenes around it. The
 * paper is a container: its type and spacing are fractions of its own width,
 * so the sheet is the same drawing from a phone column to the desktop scene,
 * and the dust scales with the type.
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

/* ── The veil (VaultSpoilerModifier.kt, "ink dust") ────────────────────── */

/** The app's numbers, in dp for 16sp writing; the scene scales them with its type. */
const DUST_CELL = 3;
const SMEAR_X = 7;
const SMEAR_Y = 3;
const REVEAL_MS = 600;
const REVEAL_DELAY_MS = 120;
/** Locking: the app veils at once; here the dust gathers back so the loop never snaps. */
const VEIL_MS = 900;
/** The writing shows nothing before this point of the reveal, and is sharp by the second. */
const SMEAR_HOLDS_UNTIL = 0.25;
const SMEAR_GONE_BY = 0.85;
/** Share of a line's band that is ink, which is what the smear spreads. */
const INK_DENSITY = 0.3;

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/* The app's AGSL shader in GLSL: three layers of particles, one per 3dp cell,
   each born at a random spot, drifting a little and fading out, wherever the
   smeared writing has any ink. On unlocking every particle leaves at its own
   moment, sliding on and shrinking. `content` is the smeared writing. */
const FRAGMENT = `
precision highp float;
uniform sampler2D content;
uniform vec2 size;
uniform float ratio;
uniform float cell;
uniform float reveal;
uniform float seconds;
uniform vec3 ink;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float dust(vec2 frag, float layer) {
  vec2 shift = vec2(layer / 3.0, layer * 0.206);
  float seed = 31.7 * layer;
  vec2 g = frag / cell + shift;
  vec2 id = floor(g);
  vec2 local = g - id;

  float present = smoothstep(0.05, 0.17, texture2D(content, (id + 0.5 - shift) * cell / size).a);
  if (present <= 0.0) return 0.0;

  float h0 = hash(id + vec2(seed, 1.3));
  float h1 = hash(id + vec2(17.3, 5.1 + seed));

  float age = seconds / (1.6 + 1.8 * h1) + h0;
  float life = floor(age);
  float u = age - life;
  vec2 born = id + vec2(life * 0.37 + seed, life * 0.71);
  float b1 = hash(born + vec2(3.7, 11.9));
  float b2 = hash(born + vec2(7.3, 2.9));
  float b3 = hash(born + vec2(5.9, 8.4));
  float b4 = hash(born + vec2(9.1, 4.6));

  float gone = smoothstep(h0 * 0.5, h0 * 0.5 + 0.4, reveal);

  float angle = b3 * 6.2831;
  float travel = 0.22 * (u - 0.5) + 0.12 * gone;
  vec2 at = vec2(0.29 + 0.42 * b1, 0.29 + 0.42 * b2) + vec2(cos(angle), sin(angle)) * travel;
  float radius = (0.09 + 0.09 * b4) * (1.0 - 0.6 * gone);

  float glow = sin(3.14159 * u);
  glow = glow * (2.0 - glow);

  float edge = 0.75 / (cell * ratio);
  float disc = 1.0 - smoothstep(radius - edge, radius + edge, length(local - at));
  return disc * present * (0.62 + 0.38 * b4) * glow * (1.0 - gone);
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;
  float d = dust(frag, 0.0);
  d = d + dust(frag, 1.0) * (1.0 - d);
  d = d + dust(frag, 2.0) * (1.0 - d);
  gl_FragColor = vec4(ink * d, d);
}`;

/**
 * The writing as the shader gets it in the app: smeared, much wider than tall,
 * so the words of a line run together and the lines stay apart. Built from the
 * band each word occupies, as alpha, on a grid of `step` px.
 */
function smearedWriting(paper: HTMLElement, writing: HTMLElement, scale: number, step: number) {
  const origin = paper.getBoundingClientRect();
  const columns = Math.max(1, Math.ceil(origin.width / step));
  const rows = Math.max(1, Math.ceil(origin.height / step));
  let field = new Float32Array(columns * rows);

  const walker = document.createTreeWalker(writing, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? "";
    for (const word of text.matchAll(/\S+/g)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      for (const box of range.getClientRects()) {
        // The letters' own band, between the ascenders and the descenders.
        const top = Math.floor((box.top - origin.top + box.height * 0.3) / step);
        const bottom = Math.ceil((box.top - origin.top + box.height * 0.74) / step);
        const left = Math.floor((box.left - origin.left) / step);
        const right = Math.ceil((box.right - origin.left) / step);
        for (let y = Math.max(0, top); y < Math.min(rows, bottom); y++) {
          field.fill(INK_DENSITY, y * columns + Math.max(0, left), y * columns + Math.min(columns, right));
        }
      }
    }
  }

  // A Gaussian blur, one axis at a time.
  const blur = (sigma: number, stride: number, lines: number, length: number, lineStride: number) => {
    const reach = Math.ceil(sigma * 3);
    const kernel = Array.from({ length: reach * 2 + 1 }, (_, i) => Math.exp(-((i - reach) ** 2) / (2 * sigma * sigma)));
    const total = kernel.reduce((sum, value) => sum + value, 0);
    const out = new Float32Array(field.length);
    for (let line = 0; line < lines; line++) {
      for (let at = 0; at < length; at++) {
        let sum = 0;
        for (let k = -reach; k <= reach; k++) {
          const from = at + k;
          if (from >= 0 && from < length) sum += field[line * lineStride + from * stride] * kernel[k + reach];
        }
        out[line * lineStride + at * stride] = sum / total;
      }
    }
    field = out;
  };
  blur((SMEAR_X * scale) / step, 1, rows, columns, columns);
  blur((SMEAR_Y * scale) / step, columns, columns, rows, 1);

  const alpha = new Uint8Array(field.length);
  for (let i = 0; i < field.length; i++) alpha[i] = Math.min(255, Math.round(field[i] * 255));
  return { alpha, columns, rows };
}

/** The dust over one sheet: a WebGL program and the uniforms it draws with. */
function createDust(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = { size: uniform("size"), ratio: uniform("ratio"), cell: uniform("cell"), reveal: uniform("reveal"), seconds: uniform("seconds") };
  // The paper's ink (--color-paper-ink).
  gl.uniform3f(uniform("ink"), 0x26 / 255, 0x24 / 255, 0x1c / 255);

  return {
    lay(width: number, height: number, ratio: number, cell: number, writing: ReturnType<typeof smearedWriting>) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.size, width, height);
      gl.uniform1f(at.ratio, canvas.width / width);
      gl.uniform1f(at.cell, cell);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.ALPHA, writing.columns, writing.rows, 0, gl.ALPHA, gl.UNSIGNED_BYTE, writing.alpha);
    },
    draw(reveal: number, seconds: number) {
      gl.uniform1f(at.reveal, reveal);
      gl.uniform1f(at.seconds, seconds);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}

const smoothstep = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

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
  const smearedRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<ReturnType<typeof createDust>>(null);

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

  // The loop below reads the lock from here, so a change of phase never
  // rebuilds the veil: it only gives the running loop a new place to go.
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // The dust. While the page is veiled it floats where the words were; on
  // unlocking it lifts over 600ms as the writing comes into focus under it;
  // once open nothing is drawn. Locking gathers it back, a little slower, so
  // the page never snaps shut. The veil is laid once (and again only when the
  // paper changes size): laying it means blurring the writing on the CPU, and
  // doing that at the moment of unlocking made the reveal stutter.
  useEffect(() => {
    const paper = paperRef.current;
    const writing = writingRef.current;
    const canvas = canvasRef.current;
    const smeared = smearedRef.current;
    if (!paper || !writing || !canvas) return;
    const dust = (dustRef.current ??= createDust(canvas));
    // Without WebGL there is no dust: the writing rests under its blur and
    // clears when the page opens (the classes below).
    if (!dust) return;

    let scale = 1;
    let cancelled = false;
    let frame = 0;
    let laid = "";
    // Where the reveal is, where it is going, and where and when it set off.
    let reveal = openRef.current ? 1 : 0;
    let target = reveal;
    let from = reveal;
    let changedAt = 0;
    let drawnOpen = false;

    // The writing comes into focus by crossing from a copy that is already
    // blurred to the sharp one. Only opacities change, so the browser never
    // has to blur the text again on a frame, which is what made it stutter.
    const show = () => {
      const smear = 1 - Math.min(1, Math.max(0, (reveal - SMEAR_HOLDS_UNTIL) / (SMEAR_GONE_BY - SMEAR_HOLDS_UNTIL)));
      const ink = smoothstep(SMEAR_HOLDS_UNTIL, 1, reveal);
      writing.style.opacity = (ink * (1 - smear)).toFixed(3);
      if (smeared) smeared.style.opacity = (ink * smear).toFixed(3);
    };

    const lay = () => {
      if (cancelled) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const fontSize = getComputedStyle(writing).fontSize;
      const key = `${paper.clientWidth}x${paper.clientHeight}@${ratio}/${fontSize}/${document.fonts?.status ?? ""}`;
      if (key === laid) return;
      laid = key;
      scale = parseFloat(fontSize) / 16 || 1;
      if (smeared) smeared.style.filter = `blur(${(SMEAR_Y * scale).toFixed(2)}px)`;
      const cell = DUST_CELL * scale;
      dust.lay(paper.clientWidth, paper.clientHeight, ratio, cell, smearedWriting(paper, writing, scale, cell / 2));
      dust.draw(reveal, performance.now() / 1000);
      show();
      setReady(true);
    };
    lay();
    const resize = new ResizeObserver(lay);
    resize.observe(paper);
    void document.fonts?.ready.then(lay);

    if (playing) {
      const tick = (now: number) => {
        const wanted = openRef.current ? 1 : 0;
        if (wanted !== target) {
          from = reveal;
          target = wanted;
          changedAt = now;
        }
        if (reveal !== target) {
          const [delay, duration] = target === 1 ? [REVEAL_DELAY_MS, REVEAL_MS] : [0, VEIL_MS];
          const progress = Math.min(1, Math.max(0, (now - changedAt - delay) / duration));
          reveal = progress >= 1 ? target : from + (target - from) * fastOutSlowIn(progress);
          show();
        }
        // Open, the canvas is cleared once and then left alone.
        if (reveal < 1 || !drawnOpen) {
          dust.draw(reveal, now / 1000);
          drawnOpen = reveal >= 1;
        }
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }
    return () => {
      cancelled = true;
      resize.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [playing]);

  return (
    <div
      ref={sceneRef}
      role="img"
      aria-label="Una página guardada en la bóveda: su texto aparece velado por polvo de tinta, se abre con tu huella y vuelve a velarse."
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
          <Writing
            ref={writingRef}
            className={cx(
              // Until the dust is ready (and without JavaScript or WebGL) it
              // rests under a blur that clears as the page opens; once the
              // dust is ready the effect above drives it instead.
              !ready && "transition-[filter] duration-[600ms] ease-app",
              !ready && !open && "blur-xs",
            )}
          />
          {/* Its smeared copy, which the writing crosses from as it opens. */}
          <Writing
            ref={smearedRef}
            className="pointer-events-none absolute inset-0 opacity-0 will-change-[opacity]"
          />

          {/* The veil: ink dots where the writing is, dissolving as it opens. */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cx(
              "pointer-events-none absolute inset-0 size-full",
              !ready && "opacity-0",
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
            "absolute size-24 rounded-full ring-1 ring-accent/60 transition-[opacity,transform] ease-fluid md:size-40",
            // It rests unseen and small, shows under the finger, and widens
            // away as the page opens; it returns to rest while out of sight.
            phase === "veiled" && "scale-75 opacity-0 duration-0",
            phase === "pressing" && "scale-75 opacity-90 duration-300",
            open && "scale-125 opacity-0 duration-1000",
          )}
        />
        <span
          className={cx(
            "relative flex items-center justify-center transition-[opacity,transform] ease-spring",
            phase === "veiled" && "scale-100 opacity-100 delay-300 duration-700",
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

/** The private page's title, rule and text, set on the sheet. */
function Writing({ ref, className }: { ref: RefObject<HTMLDivElement | null>; className?: string }) {
  return (
    <div ref={ref} aria-hidden="true" className={cx("px-[8cqw] pt-[9cqw] font-serif text-paper-ink", className)}>
      <p className="px-[6cqw] text-center text-[6.6cqw] leading-[1.15] font-light italic">{PRIVATE_PAGE.title}</p>
      <span aria-hidden="true" className="mt-[5cqw] mb-[4.5cqw] block h-px bg-paper-rule/70" />
      {PRIVATE_PAGE.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-[4.1cqw] leading-[1.7] text-pretty">
          {paragraph}
        </p>
      ))}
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
