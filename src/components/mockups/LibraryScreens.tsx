"use client";

import type { CSSProperties, ReactNode } from "react";
import { AppIcon } from "@/components/ui/DeviceFrame";
import { cx } from "@/components/ui/cx";
import { DEMO_HOME, DEMO_NOTEBOOKS, demoDate, type DemoNotebook } from "@/lib/demoContent";
import { PhoneSurface } from "./PhoneScreens";
import { TabletSurface } from "./TabletScreens";
import { Cover, ICON, NotebookIcon, Sparkle } from "./parts";

/**
 * Cuadernos, the library of notebooks (BooksScreen.kt), for the demo account:
 * the phone's gallery (BooksGalleryBanner, BooksControlsStrip, BooksGallery
 * with BookCardGridLayout) on its 411 × 923 dp canvas, and the tablet's
 * (WideBooksGallery with BookCardWideLayout) at 1280 × 800 dp. Sizes are the
 * app's own dp. The cards arrive as the app brings them in: one after
 * another, each a moment behind the last.
 */

const NOTEBOOKS = DEMO_NOTEBOOKS as readonly DemoNotebook[];

/** The demo's today, as a day count, to tell this week's notebooks apart. */
const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const dayNumber = (iso: string) => Math.round(Date.parse(`${iso}T00:00:00Z`) / 86_400_000);
const TODAY = dayNumber(
  `${NOTEBOOKS[0].edited.slice(0, 4)}-${String(MONTHS.indexOf(DEMO_HOME.month) + 1).padStart(2, "0")}-${String(DEMO_HOME.day).padStart(2, "0")}`,
);
const daysSince = (notebook: DemoNotebook) => TODAY - dayNumber(notebook.edited);

/** wideDiaryMetaLabel: days for a week, then the date. */
function editedLabel(notebook: DemoNotebook): string {
  const days = daysSince(notebook);
  return days < 7 ? `HACE ${Math.max(1, days)} D` : demoDate(notebook.edited).toUpperCase();
}

const THIS_WEEK = NOTEBOOKS.filter((notebook) => daysSince(notebook) < 7);
const EARLIER = NOTEBOOKS.filter((notebook) => daysSince(notebook) >= 7);

/* ── Controls (MorphingButton.kt) ──────────────────────────────────────── */

function IconButton({ d, selected = false, size = 16 }: { d: string; selected?: boolean; size?: number }) {
  return (
    <span
      className={cx(
        "flex size-[36px] shrink-0 items-center justify-center border-[0.5px]",
        selected
          ? "rounded-[30%] border-star/35 bg-star/12 text-star"
          : "rounded-full border-mockup-ink/12 bg-mockup-ink/4 text-mockup-ink/70",
      )}
    >
      <AppIcon d={d} size={size} />
    </span>
  );
}

function SortPills() {
  return (
    <span className="flex gap-[4px] rounded-[11px] border-[0.5px] border-mockup-ink/12 p-[3px] font-pixel text-[14px] leading-[16px] tracking-[2px]">
      <span className="flex h-[30px] items-center rounded-[8px] border-[0.5px] border-star/35 bg-star/12 px-[14px] text-star">
        Recientes
      </span>
      <span className="flex h-[30px] items-center rounded-[8px] border-[0.5px] border-transparent px-[14px] text-mockup-ink/50">
        A-Z
      </span>
    </span>
  );
}

/* ── A notebook's card ─────────────────────────────────────────────────── */

/** Far stars of a coverless card, as fractions of the card: x, y, alpha. */
const FAR_STARS: [number, number, number][] = [
  [0.08, 0.18, 0.5],
  [0.21, 0.62, 0.3],
  [0.3, 0.3, 0.2],
  [0.38, 0.82, 0.3],
  [0.62, 0.14, 0.35],
  [0.71, 0.7, 0.25],
  [0.83, 0.34, 0.4],
  [0.92, 0.78, 0.2],
  [0.55, 0.9, 0.15],
  [0.14, 0.88, 0.2],
  [0.9, 0.1, 0.25],
];

/** What fills a card: the notebook's photo, or the star of a coverless one. */
function CardArt({ notebook, width, height }: { notebook: DemoNotebook; width: number; height: number }) {
  if (notebook.cover) {
    const coverHeight = width / notebook.cover.aspect;
    // A tall photo keeps its upper third in the card; a square one is centred.
    const top = notebook.cover.aspect < 0.8 ? -(coverHeight - height) * 0.42 : -(coverHeight - height) / 2;
    return (
      <>
        <Cover notebook={notebook} width={width} top={top} />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/5"
          style={{ background: "linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.55))" }}
        />
      </>
    );
  }
  const glow = height * 0.62;
  return (
    <span aria-hidden="true" className="absolute inset-0">
      {FAR_STARS.map(([x, y, alpha]) => (
        <span
          key={`${x}-${y}`}
          className="absolute size-[1.5px] rounded-full bg-white"
          style={{ left: `${x * 100}%`, top: `${y * 100}%`, opacity: alpha }}
        />
      ))}
      <span
        className="absolute top-[42%] left-1/2 -translate-1/2 rounded-full"
        style={{
          width: glow,
          height: glow,
          background: "radial-gradient(closest-side, color-mix(in srgb, var(--color-star) 28%, transparent), transparent)",
        }}
      />
      <Sparkle size={height * 0.2} className="absolute top-[42%] left-1/2 -translate-1/2 text-star" />
    </span>
  );
}

function PagesChip({ notebook }: { notebook: DemoNotebook }) {
  return (
    <p className="flex items-center gap-[8px] font-pixel text-[9px] leading-[11px] tracking-[0.1em] whitespace-nowrap">
      <span className="rounded-[6px] bg-white/16 px-[7px] py-[2px] text-white">{`${notebook.pages.length} PÁG`}</span>
      <span className="text-white/70">{`· ${editedLabel(notebook)}`}</span>
    </p>
  );
}

function EditButton({ className }: { className: string }) {
  return (
    <span className={cx("absolute flex size-[27px] items-center justify-center rounded-full bg-black/45 text-white", className)}>
      <AppIcon d={ICON.edit} size={13} />
    </span>
  );
}

/** Wraps a card so it arrives on its turn (globals.css `library-card`). */
function Arriving({ index, step, children }: { index: number; step: number; children: ReactNode }) {
  return (
    <div className="library-card" style={{ "--card-delay": `${index * step}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

const TEXT_SHADOW = { textShadow: "0 1px 6px rgb(0 0 0 / 0.5)" };

/* ── Phone ─────────────────────────────────────────────────────────────── */

const PHONE_CARD_W = 363;
const PHONE_CARD_H = PHONE_CARD_W / 1.6;

function PhoneCard({ notebook }: { notebook: DemoNotebook }) {
  return (
    <div className="relative overflow-hidden rounded-[14px] bg-[#050505]" style={{ height: PHONE_CARD_H }}>
      <CardArt notebook={notebook} width={PHONE_CARD_W} height={PHONE_CARD_H} />
      <p className="absolute top-[12px] left-[14px] font-pixel text-[11px] leading-[13px] tracking-[2px] whitespace-pre text-star">
        {"✦  CUADERNO"}
      </p>
      <EditButton className="top-[8px] right-[8px]" />
      <div className="absolute inset-x-[14px] bottom-[12px]">
        <p className="font-serif text-[22px] leading-[24px] font-light tracking-[-0.4px] text-white" style={TEXT_SHADOW}>
          {notebook.title}
        </p>
        <div className="mt-[6px]">
          <PagesChip notebook={notebook} />
        </div>
      </div>
    </div>
  );
}

export function PhoneLibrary({ active }: { active: boolean }) {
  return (
    <PhoneSurface active={active}>
      <p className="absolute top-[70px] left-[24px] font-pixel text-[12px] leading-[14px] tracking-[3px] whitespace-pre text-star">
        {`BIBLIOTECA  ·  ${NOTEBOOKS.length} CUADERNOS`}
      </p>
      <p className="absolute top-[98px] left-[24px] font-serif text-[38px] leading-[42px] font-light text-mockup-ink italic">
        Cuadernos
      </p>
      <div className="absolute top-[60px] right-[24px] flex gap-[10px]">
        <IconButton d={ICON.search} />
        <IconButton d={ICON.info} />
      </div>

      <div className="absolute inset-x-[24px] top-[152px] flex h-[48px] items-center justify-between">
        <SortPills />
        <span className="flex gap-[10px]">
          <IconButton d={ICON.grid} selected />
          <IconButton d={ICON.list} />
        </span>
      </div>

      <div
        className="absolute inset-x-[24px] top-[216px] bottom-0 flex flex-col gap-[14px] overflow-hidden"
        style={{ maskImage: "linear-gradient(to bottom, black 78%, transparent 96%)" }}
      >
        {NOTEBOOKS.slice(0, 4).map((notebook, index) => (
          <Arriving key={notebook.id} index={index} step={70}>
            <PhoneCard notebook={notebook} />
          </Arriving>
        ))}
      </div>
    </PhoneSurface>
  );
}

/* ── Tablet ────────────────────────────────────────────────────────────── */

const WIDE_LEFT = 72;
const WIDE_RIGHT = 28;
const WIDE_GAP = 16;
const WIDE_COLUMNS = 4;
const WIDE_CARD_W = (1280 - WIDE_LEFT - WIDE_RIGHT - WIDE_GAP * (WIDE_COLUMNS - 1)) / WIDE_COLUMNS;
const WIDE_CARD_H = WIDE_CARD_W / 1.42;

function WideCard({ notebook }: { notebook: DemoNotebook }) {
  return (
    <div
      className="relative overflow-hidden rounded-[16px] border-[0.5px] border-mockup-ink/10 bg-[#050505]"
      style={{ height: WIDE_CARD_H }}
    >
      <CardArt notebook={notebook} width={WIDE_CARD_W} height={WIDE_CARD_H} />
      <p className="absolute top-[14px] left-[14px] flex items-center gap-[4px] font-pixel text-[9px] leading-[11px] tracking-[0.2em] text-white/75">
        <span className="font-sans tracking-normal text-star">✦</span>
        CUADERNO
      </p>
      <EditButton className="top-[12.5px] right-[12.5px]" />
      <div className="absolute inset-x-[16px] bottom-[14px]">
        <p className="font-serif text-[18px] leading-[21px] text-white" style={TEXT_SHADOW}>
          {notebook.title}
        </p>
        <div className="mt-[8px]">
          <PagesChip notebook={notebook} />
        </div>
      </div>
    </div>
  );
}

function WideSectionHeader({ title, count, note }: { title: string; count: number; note?: string }) {
  return (
    <p className="flex h-[14px] items-center font-pixel text-[12px] leading-[14px] whitespace-pre">
      <span className="tracking-[0.22em] text-mockup-ink/42">{title}</span>
      <span className="ml-[8px] text-star">{`·  ${count}`}</span>
      {note ? <span className="ml-[8px] font-serif text-[12px] text-mockup-ink/42 italic">{note}</span> : null}
      <span className="ml-[14px] h-[0.5px] flex-1 bg-mockup-ink/10" />
    </p>
  );
}

function WideGrid({ notebooks, from }: { notebooks: readonly DemoNotebook[]; from: number }) {
  return (
    <div className="grid grid-cols-4 gap-[16px]">
      {notebooks.map((notebook, index) => (
        <Arriving key={notebook.id} index={from + index} step={45}>
          <WideCard notebook={notebook} />
        </Arriving>
      ))}
    </div>
  );
}

export function TabletLibrary({ active }: { active: boolean }) {
  return (
    <TabletSurface active={active}>
      <p className="absolute top-[43px] left-[72px] font-pixel text-[12px] leading-[14px] tracking-[3px] whitespace-pre text-star">
        {`BIBLIOTECA  ·  ${NOTEBOOKS.length} CUADERNOS`}
      </p>
      <p className="absolute top-[71px] left-[72px] font-serif text-[46px] leading-[50px] font-light text-mockup-ink italic">
        Cuadernos
      </p>
      <p className="absolute top-[131px] left-[72px] font-serif text-[16px] leading-[20px] text-mockup-ink-soft italic">
        Cada portada guarda una temporada tuya.
      </p>
      <div className="absolute top-[43px] right-[28px] flex flex-col items-end gap-[24px]">
        <IconButton d={ICON.search} size={19} />
        <SortPills />
      </div>

      <span className="absolute top-[165px] right-[28px] left-[72px] h-[0.5px] bg-mockup-ink/10" />

      <div
        className="absolute top-[183px] right-[28px] bottom-0 left-[72px] overflow-hidden"
        style={{ maskImage: "linear-gradient(to bottom, black 86%, transparent)" }}
      >
        <WideSectionHeader title="ESTA SEMANA" count={THIS_WEEK.length} note="editados recientemente" />
        <div className="mt-[16px]">
          <WideGrid notebooks={THIS_WEEK} from={0} />
        </div>
        <div className="mt-[30px]">
          <WideSectionHeader title="REVISITA" count={EARLIER.length} />
        </div>
        <div className="mt-[16px]">
          <WideGrid notebooks={EARLIER.slice(0, 8)} from={THIS_WEEK.length} />
        </div>
      </div>

      <span className="absolute top-[681px] right-[32px] flex h-[54px] items-center gap-[12px] rounded-full bg-star pr-[24px] pl-[20px] font-serif text-[16px] font-semibold text-[#06060a] shadow-[0_10px_28px_rgb(0_0_0/0.4)]">
        <NotebookIcon size={24} />
        Nuevo cuaderno
      </span>
    </TabletSurface>
  );
}
