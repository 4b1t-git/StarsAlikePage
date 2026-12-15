"use client";

import { useId } from "react";
import MockupStarfield from "./MockupStarfield";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { mockupCover } from "@/lib/assets";

const DESIGN_W = 1280;
const DESIGN_H = 800;

/**
 * The app's landscape tablet "Inicio" screen (HomeScreen.kt, WideHomeContent),
 * laid out on the fixed 1280 x 800 design canvas and scaled to the frame.
 * Labels follow the current app strings (res/values/strings.xml): the
 * notebooks are "Cuadernos" (the app retired "Diarios"), the continue card
 * wears "CONTINUAR ESCRIBIENDO", and the cozy line is one of the app's
 * afternoon lines. A depiction only: nothing inside is interactive.
 *
 * Accent and surface theme come from the enclosing scope (`--color-star`,
 * `.mockup-cosmos` / `.mockup-cream`), so the showcase can recolor it.
 */

const TEAL = "#176B62"; // fixed "Retomar" color in ContinueWritingCard (not the accent)

const BOTTOM_WASH = "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(5,5,5,0.9) 100%)";

type Notebook = { title: string; meta: string; cover: string; selected?: boolean };

const NOTEBOOKS: Notebook[] = [
  { title: "Mi vida", meta: "6 PÁG · HOY", cover: mockupCover("cover_diario.png"), selected: true },
  { title: "Historias", meta: "3 PÁG · HOY", cover: mockupCover("cover_historias.png") },
  { title: "Viaje al campo", meta: "7 PÁG · AYER", cover: mockupCover("forest.png") },
  { title: "Tecnología", meta: "9 PÁG · 23 AGO", cover: mockupCover("cover_codigo.png") },
  { title: "Compras", meta: "3 PÁG · 16 AGO", cover: mockupCover("cover_compras.png") },
  { title: "Proyectos", meta: "5 PÁG · 15 AGO", cover: mockupCover("cover_arquitectura.png") },
  { title: "Fotografía", meta: "2 PÁG · 9 AGO", cover: mockupCover("cover_caza.png") },
  { title: "Inolvidable", meta: "4 PÁG · 8 JUL", cover: mockupCover("cover_inolvidable.png") },
];

function StatCell({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-[family-name:var(--font-serif)] text-[22px] leading-[24px] text-mockup-ink">
        {value}
      </span>
      <span className="mt-[5px] font-[family-name:var(--font-pixel)] text-[10px] leading-[11px] tracking-[0.2em] text-mockup-ink-ghost uppercase">
        {label}
      </span>
    </div>
  );
}

const StatDivider = () => <span className="mx-[18px] h-[34px] w-px bg-mockup-panel" />;

/** Negative delay derived from the instance id, so several breathing borders
 *  on screen never pulse in lockstep. */
export function useSyncedAnimationDelay() {
  const id = useId();
  const offset = Array.from(id).reduce((total, character) => total + character.charCodeAt(0), 0);
  return `-${(offset * 997) % 11000}ms`;
}

/**
 * Comet that travels once around a rounded border then rests, a port of
 * breathingAccentBorder.kt (recent notebook cards and the Enfoque pill).
 * Drawn as an SVG stroke so it follows the real rounded rect; dash and glow
 * are animated in CSS (globals.css, `.breathe-*`).
 */
function BreathingBorder({ w, h, radius, stroke = 2 }: { w: number; h: number; radius: number; stroke?: number }) {
  const inset = stroke / 2;
  const rect = {
    x: inset,
    y: inset,
    width: w - stroke,
    height: h - stroke,
    rx: Math.max(0, radius - inset),
    pathLength: 1,
    strokeWidth: stroke,
  };
  const delay = useSyncedAnimationDelay();
  return (
    <svg className="breathe-border pointer-events-none absolute inset-0" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      <rect className="breathe-base" {...rect} />
      <rect className="breathe-comet" style={{ animationDelay: delay }} {...rect} />
    </svg>
  );
}

function SectionRule({ label, action }: { label: string; action?: string }) {
  return (
    <div className="flex items-center">
      <span className="font-[family-name:var(--font-pixel)] text-[12px] tracking-[0.25em] text-mockup-ink-ghost">{label}</span>
      {action ? (
        <span className="ml-[18px] font-[family-name:var(--font-pixel)] text-[12px] tracking-[0.22em] text-star">{action}</span>
      ) : null}
      <span className="ml-[18px] h-px flex-1 bg-mockup-panel" />
    </div>
  );
}

export function HomeMockup({ active = true }: { active?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-cosmos-void font-[family-name:var(--font-sans)] text-mockup-ink">
      {/* Twinkling starfield, a port of StarfieldBackground.kt */}
      <MockupStarfield active={active} className="absolute inset-0 h-full w-full" />

      <ScaledCanvas width={DESIGN_W} height={DESIGN_H}>
        {/* Greeting and stats */}
        <header className="absolute top-[38px] right-[32px] left-[108px] h-[124px]">
          <p className="font-[family-name:var(--font-pixel)] text-[12px] tracking-[0.28em] text-mockup-ink-soft">
            MIÉRCOLES <span className="text-star">· 26 DE AGOSTO</span>
          </p>
          <h3 className="mt-[14px] font-[family-name:var(--font-serif)] text-[48px] leading-none font-light tracking-[-0.035em] text-mockup-ink">
            Buenas <span className="text-star italic">tardes</span>
          </h3>
          <p className="shimmer-accent mt-[16px] font-[family-name:var(--font-serif)] text-[17px] italic">
            Todo gran recuerdo empezó como un borrador.
          </p>

          <div className="absolute top-[42px] right-0 flex items-center">
            <StatCell value="10" label="Cuadernos" />
            <StatDivider />
            <StatCell value="3.214" label="Palabras" />
            <StatDivider />
            <StatCell value="41" label="Páginas" />
          </div>
        </header>

        <div className="absolute top-[181px] right-[32px] left-[108px]">
          <SectionRule label="ÚLTIMOS CUADERNOS" action="VER TODOS →" />
        </div>

        {/* Recent notebooks (overflows and clips at the edge, like the app) */}
        <div className="absolute top-[210px] left-[108px] flex gap-[16px]">
          {NOTEBOOKS.map((notebook) => (
            <div
              key={notebook.title}
              className={`relative h-[214px] w-[158px] shrink-0 overflow-hidden rounded-[16px] border bg-cosmos-smoke ${
                notebook.selected
                  ? "border-star/70 shadow-[0_0_24px_color-mix(in_srgb,var(--color-star)_18%,transparent)]"
                  : "border-star/35"
              }`}
            >
              <span className="absolute inset-0" style={{ background: notebook.cover }} />
              <span className="absolute inset-x-0 bottom-0 h-[110px]" style={{ background: BOTTOM_WASH }} />
              <span className="absolute inset-x-[14px] bottom-[14px] flex flex-col">
                <span className="line-clamp-2 font-[family-name:var(--font-serif)] text-[17px] leading-[19px] text-white">
                  {notebook.title}
                </span>
                <span className="mt-1 font-[family-name:var(--font-pixel)] text-[10px] tracking-wide text-white/65">
                  {notebook.meta}
                </span>
              </span>
              {notebook.selected ? <BreathingBorder w={158} h={214} radius={16} /> : null}
            </div>
          ))}
        </div>

        <div className="absolute top-[451px] right-[32px] left-[108px]">
          <SectionRule label="CONTINUAR ESCRIBIENDO" />
        </div>

        {/* Continue writing card plus the two utility cards */}
        <div className="absolute top-[482px] right-[32px] left-[108px] grid grid-cols-[1.65fr_1fr] gap-[20px]">
          <div className="paper-grain flex h-[254px] flex-col rounded-[18px] px-[22px] pt-[20px] pb-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
            <span className="flex items-center gap-2">
              <span className="breathe-dot h-1.5 w-1.5 rounded-full bg-star shadow-[0_0_8px_var(--color-star)]" />
              <span className="font-[family-name:var(--font-pixel)] text-[10.5px] tracking-[0.22em] text-paper-ink-soft/75">
                CONTINUAR ESCRIBIENDO
              </span>
            </span>
            <span className="mt-[12px] block text-center font-[family-name:var(--font-serif)] text-[23px] leading-[26px] text-paper-ink italic">
              Domingo en la playa
            </span>
            <span className="mx-auto mt-[12px] block max-w-[470px] text-[12.5px] leading-[19px] text-paper-ink-soft">
              El agua estaba fría, pero valió la pena. Mañana quiero volver temprano
              para ver el amanecer.
            </span>
            <span className="mx-auto mt-[10px] flex w-[470px] flex-col gap-[4px] text-[12.5px] leading-[18px] text-paper-ink-soft">
              {["Llevar la cámara", "Salir antes de las siete"].map((item) => (
                <span key={item} className="flex items-center gap-[8px]">
                  <span className="text-star">✦</span>
                  {item}
                </span>
              ))}
            </span>
            <span className="mt-auto block border-t border-dashed border-paper-ink/20" />
            <span className="mt-[12px] flex items-center justify-between">
              <span className="truncate font-[family-name:var(--font-pixel)] text-[10px] tracking-[0.12em] text-paper-ink-soft/40 uppercase">
                MI VIDA · HOY · 18:40
              </span>
              <span className="ml-3 flex shrink-0 items-center gap-1 text-[12px] font-semibold" style={{ color: TEAL }}>
                Retomar
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-[16px]">
            <div className="relative h-[118px] overflow-hidden rounded-[18px] bg-cosmos-smoke px-[20px] pt-[24px] shadow-[0_14px_34px_rgba(0,0,0,0.34)]">
              <span className="font-[family-name:var(--font-pixel)] text-[10px] tracking-[0.22em] text-star">MODO ENFOQUE</span>
              <span className="mt-[14px] block font-[family-name:var(--font-serif)] text-[22px] leading-none text-mockup-ink">
                Controla tu tiempo
              </span>
              <span className="mt-[11px] block font-[family-name:var(--font-pixel)] text-[9px] tracking-[0.14em] text-mockup-ink-ghost">
                POMODORO · CONTROL Y TRAZABILIDAD DEL TIEMPO
              </span>
              <span className="absolute top-1/2 right-[20px] flex h-[42px] w-[42px] -translate-y-1/2 items-center justify-center rounded-full bg-mockup-panel text-mockup-ink-soft">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="M12 7.5V12l3 1.8" />
                </svg>
              </span>
            </div>

            <div className="relative h-[120px] overflow-hidden rounded-[18px] bg-star px-[20px] pt-[24px] text-mockup-on-accent shadow-[0_16px_36px_rgba(0,0,0,0.4)]">
              <span className="font-[family-name:var(--font-pixel)] text-[10px] tracking-[0.22em] opacity-65">CAPTURA AL VUELO</span>
              <span className="mt-[14px] block font-[family-name:var(--font-serif)] text-[23px] leading-none">Nota rápida</span>
              <span className="mt-[10px] block font-[family-name:var(--font-serif)] text-[14px] italic opacity-70">
                Una idea, una frase, antes de que se escape.
              </span>
              <span className="absolute top-1/2 right-[20px] flex h-[42px] w-[42px] -translate-y-1/2 items-center justify-center rounded-full bg-black/10 text-[24px]">
                +
              </span>
            </div>
          </div>
        </div>
      </ScaledCanvas>
    </div>
  );
}
