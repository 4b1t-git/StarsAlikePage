"use client";

import MockupStarfield from "./MockupStarfield";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { mockupCover } from "@/lib/assets";

const DESIGN_W = 1280;
const DESIGN_H = 800;

/**
 * The app's landscape tablet "Cuadernos" screen (BooksScreen.kt, the wide
 * layout): the "BIBLIOTECA · N CUADERNOS" stamp, the italic title, a cozy
 * line from `books_cozy_lines`, search and sort in the trailing column, then
 * "Esta semana" and "Revisita" rows of notebook cards and the extended
 * "Nuevo cuaderno" button. The stats row and the "Compartidos" tab of older
 * builds are gone from the app, so they are gone here too. A depiction only.
 */

type Notebook = { title: string; pages: number; edited: string; cover: string };

const THIS_WEEK: Notebook[] = [
  { title: "Mi vida", pages: 6, edited: "Recién", cover: mockupCover("cover_diario.png") },
  { title: "Historias", pages: 3, edited: "Hace 4 h", cover: mockupCover("cover_historias.png") },
  { title: "Viaje al campo", pages: 7, edited: "Hace 1 d", cover: mockupCover("forest.png") },
];

const REVISIT: Notebook[] = [
  { title: "Tecnología", pages: 9, edited: "23 AGO", cover: mockupCover("cover_codigo.png") },
  { title: "Compras", pages: 3, edited: "16 AGO", cover: mockupCover("cover_compras.png") },
  { title: "Proyectos", pages: 5, edited: "15 AGO", cover: mockupCover("cover_arquitectura.png") },
  { title: "Fotografía", pages: 2, edited: "9 AGO", cover: mockupCover("cover_caza.png") },
];

const COVER_WASH = "linear-gradient(to bottom, transparent 38%, rgba(0,0,0,0.78) 100%)";

function SectionTitle({ title, count, note }: { title: string; count: number; note?: string }) {
  return (
    <div className="flex items-center">
      <span className="font-[family-name:var(--font-pixel)] text-[11px] tracking-[0.27em] text-mockup-ink-ghost">{title}</span>
      <span className="ml-[8px] font-[family-name:var(--font-pixel)] text-[11px] tracking-[0.12em] text-star">· {count}</span>
      {note ? <span className="ml-[8px] text-[11px] text-mockup-ink-ghost">{note}</span> : null}
      <span className="ml-[14px] h-px flex-1 bg-mockup-panel" />
    </div>
  );
}

function NotebookCard({ notebook }: { notebook: Notebook }) {
  return (
    <div className="relative h-[190px] w-[272px] shrink-0 overflow-hidden rounded-[15px] border border-white/[0.07] bg-cosmos-smoke shadow-[0_12px_30px_rgba(0,0,0,0.3)]">
      <span className="absolute inset-0" style={{ background: notebook.cover }} />
      <span className="absolute inset-0" style={{ background: COVER_WASH }} />
      <span className="absolute top-[12px] left-[14px] font-[family-name:var(--font-pixel)] text-[9px] tracking-[0.2em] text-star">
        ✦ CUADERNO
      </span>
      <span className="absolute top-[10px] right-[10px] flex h-[28px] w-[28px] items-center justify-center rounded-full bg-black/50 text-white/85">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
        </svg>
      </span>
      <span className="absolute inset-x-[14px] bottom-[14px]">
        <span className="block font-[family-name:var(--font-serif)] text-[20px] leading-[22px] text-white">{notebook.title}</span>
        <span className="mt-[7px] flex items-center gap-[8px] font-[family-name:var(--font-pixel)] text-[9px] tracking-[0.12em] text-white/65">
          <span className="rounded-[5px] bg-white/15 px-[7px] py-[5px] text-white/80">{notebook.pages} PÁG</span>
          <span>· {notebook.edited}</span>
        </span>
      </span>
    </div>
  );
}

export function AppMockup({ active = true }: { active?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-cosmos-void font-[family-name:var(--font-sans)] text-mockup-ink">
      <MockupStarfield active={active} className="absolute inset-0 h-full w-full" />

      <ScaledCanvas width={DESIGN_W} height={DESIGN_H}>
        <header className="absolute top-[38px] right-[32px] left-[108px] flex items-start">
          <div className="flex-1">
            <p className="font-[family-name:var(--font-pixel)] text-[12px] tracking-[0.25em] text-star">
              BIBLIOTECA · 10 CUADERNOS
            </p>
            <h1 className="mt-[14px] font-[family-name:var(--font-serif)] text-[46px] leading-[50px] font-light text-mockup-ink italic">
              Cuadernos
            </h1>
            <p className="shimmer-accent mt-[10px] font-[family-name:var(--font-serif)] text-[17px] italic">
              Cada portada guarda una temporada tuya.
            </p>
          </div>

          <div className="flex flex-col items-end">
            <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-star/30 bg-cosmos-void/70 text-mockup-ink-soft">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3-3" />
              </svg>
            </span>
            <span className="mt-[24px] flex rounded-full border border-mockup-hairline bg-mockup-panel p-[3px] text-[11px]">
              <span className="rounded-full px-[14px] py-[6px] font-medium text-star" style={{ backgroundColor: "var(--color-star-ghost)" }}>
                Recientes
              </span>
              <span className="px-[14px] py-[6px] text-mockup-ink-ghost">A-Z</span>
            </span>
          </div>
        </header>

        <span className="absolute top-[160px] right-[32px] left-[108px] h-px bg-mockup-panel" />

        <div className="absolute top-[178px] right-[32px] left-[108px]">
          <SectionTitle title="ESTA SEMANA" count={3} note="editados recientemente" />
          <div className="mt-[16px] flex gap-[16px]">
            {THIS_WEEK.map((notebook) => (
              <NotebookCard key={notebook.title} notebook={notebook} />
            ))}
          </div>
        </div>

        <div className="absolute top-[428px] right-[32px] left-[108px]">
          <SectionTitle title="REVISITA" count={7} />
          <div className="mt-[16px] flex gap-[16px]">
            {REVISIT.map((notebook) => (
              <NotebookCard key={notebook.title} notebook={notebook} />
            ))}
          </div>
        </div>

        <span className="absolute right-[26px] bottom-[24px] z-20 flex h-[54px] items-center gap-[12px] rounded-full bg-star px-[22px] text-mockup-on-accent shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span className="font-[family-name:var(--font-serif)] text-[17px] font-semibold">Nuevo cuaderno</span>
        </span>
      </ScaledCanvas>
    </div>
  );
}
