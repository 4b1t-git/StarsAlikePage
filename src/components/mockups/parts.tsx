import type { CSSProperties, ReactNode } from "react";
import { AppIcon } from "@/components/ui/DeviceFrame";
import { cx } from "@/components/ui/cx";
import { mockupCover } from "@/lib/assets";
import { fourPointStar } from "@/lib/star";
import {
  DEMO_ACCOUNT,
  DEMO_HOME,
  DEMO_TAGS,
  demoDate,
  demoLinkTitle,
  type DemoNotebook,
  type DemoPage,
} from "@/lib/demoContent";

/**
 * Pieces the showcase screens share (Inicio, Cuaderno and Constelación, on the
 * tablet and the phone), measured on the listing captures in dp. They draw the
 * demo account of demoContent.ts and take the accent and theme from the
 * enclosing scope (`--color-star`, `.mockup-cosmos` / `.mockup-cream`).
 */

/** "Retomar" keeps the app's fixed teal (ContinueWritingCard), not the accent. */
const TEAL = "#176B62";

/** The continue card sets its text larger on the tablet (tablet_home). */
export type Device = "phone" | "tablet";

/** Material icons the screens use, exact (material-icons-extended). */
export const ICON = {
  back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
  search:
    "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
  grid: "M3 3v8h8V3H3zm6 6H5V5h4v4zm-6 4v8h8v-8H3zm6 6H5v-4h4v4zm4-16v8h8V3h-8zm6 6h-4V5h4v4zm-6 4v8h8v-8h-8zm6 6h-4v-4h4v4z",
  list: "M3 14h4v-4H3v4zm0 5h4v-4H3v4zM3 9h4V5H3v4zm5 5h13v-4H8v4zm0 5h13v-4H8v4zM8 5v4h13V5H8z",
  clock:
    "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
  add: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
  info: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",
  edit: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  chevronUp:
    "M8.12 14.71L12 10.83l3.88 3.88c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L12.7 8.71c-.39-.39-1.02-.39-1.41 0L6.7 13.3c-.39.39-.39 1.02 0 1.41.39.38 1.03.39 1.42 0z",
  /** Outlined.Book: Cuadernos in the bottom bar. */
  book: "M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 4h2v5l-1-.75L9 9V4zm9 16H6V4h1v9l3-2.25L13 13V4h5v16z",
  /** Outlined.Grain: Constelación in the bottom bar. */
  grain:
    "M10 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM6 8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12-8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-4 8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm4-4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-4-4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-4-4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z",
};

/* ── Small glyphs the app draws itself ─────────────────────────────────── */

/** Inicio's star (DashboardScreen.kt): eight points, outer 0.82, inner 0.36. */
export function HomeStarIcon({ size = 22 }: { size?: number }) {
  const outer = 12 * 0.82;
  const inner = outer * 0.36;
  const points = Array.from({ length: 8 }, (_, index) => {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (index * Math.PI) / 4;
    return `${(12 + radius * Math.cos(angle)).toFixed(2)},${(12 + radius * Math.sin(angle)).toFixed(2)}`;
  });
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points={points.join(" ")} />
    </svg>
  );
}

/** Tu historia (HistoryConstellationIcon): four stars on one rising line. */
export function HistoryIcon({ size = 22 }: { size?: number }) {
  const stars: [number, number][] = [
    [4.5, 17.5],
    [9.5, 9],
    [16, 13],
    [19.5, 5],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polyline
        points={stars.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {stars.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.9" />
      ))}
    </svg>
  );
}

/** New page (PlusComposeIcon): a pencil over a sheet open at its corner. */
export function ComposeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 4.5H6a2 2 0 0 0-2 2V18a2 2 0 0 0 2 2h11.5a2 2 0 0 0 2-2v-5M17.9 3.4a1.95 1.95 0 0 1 2.7 2.7L12.3 14.4 9 15l.6-3.3Z" />
    </svg>
  );
}

/** The "+" on Cuadernos (PlusGlyphs.kt PlusNotebookIcon): a ring bound notebook. */
export function NotebookIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8.2 3H17a2.2 2.2 0 0 1 2.2 2.2v13.6A2.2 2.2 0 0 1 17 21H8.2A2.2 2.2 0 0 1 6 18.8V5.2A2.2 2.2 0 0 1 8.2 3ZM4 7.5h4M4 12h4M4 16.5h4M11.5 8h4" />
    </svg>
  );
}

/** Default.Hub, as the open notebook's header draws it. */
export function HubIcon({ size = 20 }: { size?: number }) {
  const satellites: [number, number][] = [
    [12, 3],
    [4.2, 8.5],
    [19.8, 8.5],
    [6.8, 18.5],
    [17.2, 18.5],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {satellites.map(([x, y]) => (
        <line key={`l-${x}-${y}`} x1="12" y1="12" x2={x} y2={y} stroke="currentColor" strokeWidth="1.5" />
      ))}
      <circle cx="12" cy="12" r="3.8" />
      {satellites.map(([x, y]) => (
        <circle key={`c-${x}-${y}`} cx={x} cy={y} r="2.5" />
      ))}
    </svg>
  );
}

/** The four point star the app's covers and chrome wear. */
export function Sparkle({ size, className, style }: { size: number; className?: string; style?: CSSProperties }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      style={style}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={fourPointStar(size / 2, size / 2, size / 2, 0.2)} />
    </svg>
  );
}

/* ── Text ──────────────────────────────────────────────────────────────── */

/** "JUEVES · 26 DE NOVIEMBRE", the day and month in the accent. */
export function DateStamp({ className }: { className?: string }) {
  return (
    <p className={cx("font-pixel text-[12px] leading-[14px] tracking-[0.145em] whitespace-pre text-mockup-ink", className)}>
      {`${DEMO_HOME.weekday.toUpperCase()}  ·  `}
      <span className="text-star">{DEMO_HOME.day}</span>
      {" DE "}
      <span className="text-star">{DEMO_HOME.month.toUpperCase()}</span>
    </p>
  );
}

/** "Buenos días, Alex" in light Fraunces, the name in the accent's italic.
 *  A paragraph, not a heading: the page has one h1 and a render's titles
 *  are part of a picture. */
export function Greeting({ className }: { className?: string }) {
  return (
    <p className={cx("font-serif font-light tracking-[-0.01em] text-mockup-ink", className)}>
      {DEMO_HOME.greeting.split(" ")[0]}{" "}
      <span className="text-star italic">
        {DEMO_HOME.greeting.split(" ").slice(1).join(" ")}, {DEMO_ACCOUNT.name}
      </span>
    </p>
  );
}

/** A pixel eyebrow followed by a hairline, with an optional accent action. */
export function SectionRule({ label, action, className }: { label: string; action?: string; className?: string }) {
  return (
    <div className={cx("flex items-center", className)}>
      <span className="font-pixel text-[12px] leading-[14px] tracking-[0.22em] text-mockup-ink-ghost">{label}</span>
      {action ? (
        <span className="ml-[18px] font-pixel text-[12px] leading-[14px] tracking-[0.22em] text-star">{action}</span>
      ) : null}
      <span className="ml-[18px] h-px flex-1 bg-mockup-hairline" />
    </div>
  );
}

/** One figure of the account: a serif number over a pixel label. */
export function Figure({ value, label, gap }: { value: number; label: string; gap: number }) {
  return (
    <span className="flex flex-col items-center">
      <span className="font-serif text-[22px] leading-[22px] text-mockup-ink">{value}</span>
      <span
        className="font-pixel text-[10px] leading-[11px] tracking-[0.14em] text-mockup-ink-ghost"
        style={{ marginTop: gap }}
      >
        {label}
      </span>
    </span>
  );
}

/** The paragraphs of a page, links in the accent and underlined. */
function PageText({ page, className, gap = 0 }: { page: DemoPage; className?: string; gap?: number }) {
  return (
    <div className={className}>
      {page.paragraphs.map((runs, index) => (
        <p key={index} style={index ? { marginTop: gap } : undefined}>
          {runs.map((run, runIndex) =>
            typeof run === "string" ? (
              run
            ) : (
              <span
                key={runIndex}
                className="text-star underline decoration-[0.5px] underline-offset-[2px]"
              >
                {demoLinkTitle(run.link)}
              </span>
            ),
          )}
        </p>
      ))}
    </div>
  );
}

/* ── Images ────────────────────────────────────────────────────────────── */

/**
 * A cover photo drawn at its own shape (so `cover` sizing is exact) and
 * placed by its top left corner in dp; the parent clips it.
 */
export function Cover({
  notebook,
  width,
  left = 0,
  top = 0,
  className,
}: {
  notebook: DemoNotebook;
  width: number;
  left?: number;
  top?: number;
  className?: string;
}) {
  if (!notebook.cover) return null;
  return (
    <span
      aria-hidden="true"
      className={cx("absolute block", className)}
      style={{
        left,
        top,
        width,
        height: width / notebook.cover.aspect,
        background: mockupCover(notebook.cover.file),
      }}
    />
  );
}

/* ── Cards ─────────────────────────────────────────────────────────────── */

/**
 * A notebook on Inicio (NotebookCard, 160 × 220): its cover under a dark wash,
 * the title in Fraunces and "3 PÁG · 21 NOV". A notebook without a cover is
 * the app's coverless card, near black in both themes, with an accent star.
 * The newest one wears the accent border, breathing.
 */
export function NotebookCard({ notebook, newest = false }: { notebook: DemoNotebook; newest?: boolean }) {
  const cover = notebook.cover;
  const portrait = cover ? cover.aspect < 1 : false;
  return (
    <div className="relative h-[220px] w-[160px] shrink-0 overflow-hidden rounded-[16px] bg-[#050505]">
      {cover ? (
        // A portrait photo is lifted so its subject sits in the card. A square
        // cut from a capture (the photo above the title the app prints on it)
        // is drawn a little wider than the card and fades into the wash.
        <Cover
          notebook={notebook}
          width={portrait ? 160 : 200}
          left={portrait ? 0 : -20}
          top={portrait ? -53 : 0}
          className={portrait ? undefined : "[mask-image:linear-gradient(to_bottom,black_68%,transparent)]"}
        />
      ) : (
        <CoverlessArt />
      )}
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, transparent 46%, rgb(5 5 5 / 0.86) 100%)" }}
      />
      <div className="absolute inset-x-[14px] bottom-[16px] text-white">
        <p className="font-serif text-[16px] leading-[19px] text-pretty">{notebook.title}</p>
        <p className="mt-[5px] font-pixel text-[9.5px] leading-[12px] text-white/65">
          {`${notebook.pages.length} PÁG · ${demoDate(notebook.edited).toUpperCase()}`}
        </p>
      </div>
      <span
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute inset-0 rounded-[16px] border",
          newest ? "border-[1.5px] border-star" : "border-star/20",
        )}
      />
      {newest ? <span aria-hidden="true" className="mockup-breathe absolute inset-0 rounded-[16px]" /> : null}
    </div>
  );
}

/** The coverless notebook: an accent star with its glow, and a few far stars. */
function CoverlessArt() {
  const far: [number, number, number][] = [
    [24, 30, 0.5],
    [131, 22, 0.35],
    [118, 64, 0.25],
    [36, 92, 0.3],
    [142, 118, 0.4],
    [20, 150, 0.25],
    [96, 168, 0.3],
    [70, 44, 0.2],
    [52, 188, 0.3],
    [128, 196, 0.2],
    [146, 76, 0.3],
    [12, 112, 0.2],
    [104, 140, 0.15],
  ];
  return (
    <span aria-hidden="true" className="absolute inset-0">
      {far.map(([x, y, alpha]) => (
        <span
          key={`${x}-${y}`}
          className="absolute size-[1.5px] rounded-full bg-white"
          style={{ left: x, top: y, opacity: alpha }}
        />
      ))}
      <span
        className="absolute top-[110px] left-[80px] size-[110px] -translate-1/2 rounded-full"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--color-star) 28%, transparent), transparent)" }}
      />
      <Sparkle size={38} className="absolute top-[110px] left-[80px] -translate-1/2 text-star" />
    </span>
  );
}

/** A tag's dot as the page cards draw it: its colour in a paper ring. */
function TagDot({ color }: { color: string }) {
  return (
    <span
      className="size-[7px] rounded-full ring-[1.5px] ring-paper-bright"
      style={{ backgroundColor: color }}
    />
  );
}

/**
 * A page in the open notebook's grid (BookPagesScreen, PageCard): a sheet at
 * the A-series ratio with the accent bar on its left edge, the title as the
 * editor sets it (light italic, centered), the start of the text clipped to
 * the sheet, the day stamped and the tag dots.
 */
export function PageSheet({ page, width }: { page: DemoPage; width: number }) {
  return (
    <div
      className="paper-grain relative shrink-0 overflow-hidden rounded-[10px] shadow-[0_2px_8px_rgb(0_0_0/0.35)]"
      style={{ width, height: width * Math.SQRT2 }}
    >
      <span aria-hidden="true" className="absolute top-[16px] bottom-[16px] left-0 w-[4px] rounded-r-[4px] bg-star" />
      <div className="absolute inset-0 flex flex-col pt-[18px] pr-[16px] pb-[14px] pl-[20px]">
        <p className="line-clamp-2 px-[12px] text-center font-serif text-[16px] leading-[18px] font-light text-paper-ink italic">
          {page.title}
        </p>
        <PageText
          page={page}
          className="mt-[8px] min-h-0 flex-1 overflow-hidden font-serif text-[10px] leading-[17.4px] text-paper-ink"
        />
        <div className="mt-[8px] flex items-center">
          <span className="font-pixel text-[12px] leading-[12px] tracking-[1px] text-paper-ink/40">
            {demoDate(page.date).toUpperCase()}
          </span>
          <span className="ml-auto flex gap-[4px]">
            {page.tags.slice(0, 3).map((tag) => (
              <TagDot key={tag} color={DEMO_TAGS[tag]} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Inicio's "Continuar escribiendo" card: the last page written, on paper,
 * with the notebook and its day under a dashed rule and "Retomar".
 */
export function ContinueCard({ page, device, className }: { page: DemoPage; device: Device; className?: string }) {
  const tablet = device === "tablet";
  return (
    <div className={cx("paper-grain relative overflow-hidden rounded-[18px] shadow-[0_6px_18px_rgb(0_0_0/0.35)]", className)}>
      <div className="absolute inset-0 flex flex-col px-[16px] pt-[20px] pb-[18px]">
        <p className="flex items-center gap-[8px] pl-[3px]">
          <span aria-hidden="true" className="breathe-dot size-[6px] rounded-full bg-star" />
          <span
            className={cx(
              "font-pixel leading-[12px] text-paper-ink-soft/80",
              tablet ? "text-[11px] tracking-[0.14em]" : "text-[10px] tracking-[0.09em]",
            )}
          >
            CONTINUAR ESCRIBIENDO
          </span>
        </p>
        <p
          className={cx(
            "mt-[14px] text-center font-serif text-paper-ink italic",
            tablet ? "text-[23px] leading-[28px]" : "text-[19.8px] leading-[26px]",
          )}
        >
          {page.title}
        </p>
        <PageText
          page={page}
          className={cx(
            "mt-[6px] min-h-0 flex-1 overflow-hidden font-serif text-paper-ink",
            tablet ? "text-[12px] leading-[20px]" : "text-[10px] leading-[17.4px]",
          )}
        />
        <span aria-hidden="true" className="mt-[8px] h-0 border-t border-dashed border-paper-ink/20" />
        <div className="mt-[12px] flex items-center justify-between pr-[2px]">
          <span
            className={cx(
              "font-pixel leading-[12px] text-paper-ink/40",
              tablet ? "text-[11px] tracking-[0.06em]" : "text-[10px] tracking-[0.02em]",
            )}
          >
            {`${page.notebook.title.toUpperCase()} · ${demoDate(page.notebook.edited).toUpperCase()}`}
          </span>
          <span className="font-sans text-[12.5px] leading-[16px] font-semibold" style={{ color: TEAL }}>
            Retomar →
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Open notebook chrome ──────────────────────────────────────────────── */

/** A round translucent button over a cover photo (back, constellation). */
export function PhotoButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "absolute flex size-[40px] items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-[2px]",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** "✦ CUADERNO · 3 PÁGINAS" under the notebook's title. */
export function NotebookStamp({ count, className }: { count: number; className?: string }) {
  return (
    <p className={cx("flex items-center gap-[8px] font-pixel text-[12px] leading-[14px] tracking-[0.16em] text-white/85", className)}>
      <Sparkle size={11} className="text-star" />
      <span className="whitespace-pre">{`CUADERNO  ·  ${count} PÁGINAS`}</span>
    </p>
  );
}

/** Search, tag chips and the grid / list toggle of the open notebook. */
export function NotebookTools({
  notebook,
  labelGap,
  className,
}: {
  notebook: DemoNotebook;
  /** Space above "TODAS LAS PÁGINAS": 39 dp on the phone, 26 on the tablet. */
  labelGap: number;
  className?: string;
}) {
  const tags = [...new Set(notebook.pages.flatMap((page) => page.tags))].sort((a, b) => a.localeCompare(b, "es"));
  return (
    <div className={className}>
      <div className="flex h-[40px] items-center gap-[12px] rounded-[12px] border-[0.5px] border-mockup-ink/16 bg-mockup-ink/[0.04] px-[14px]">
        <AppIcon d={ICON.search} size={18} className="text-mockup-ink-ghost" />
        <span className="font-sans text-[14px] leading-none text-mockup-ink-ghost">Buscar en el cuaderno…</span>
      </div>
      <div className="mt-[12px] flex items-center gap-[6px]">
        <span className="flex h-[32px] items-center rounded-[8px] bg-star px-[9px] font-sans text-[11.5px] font-medium text-mockup-on-accent">
          Todas
        </span>
        {tags.map((tag) => (
          <span
            key={tag}
            className="flex h-[32px] items-center gap-[6px] rounded-full border-[0.5px] border-mockup-ink/14 bg-mockup-ink/[0.04] px-[9px] font-sans text-[11.5px] text-mockup-ink"
          >
            <span className="size-[6px] rounded-full" style={{ backgroundColor: DEMO_TAGS[tag] }} />
            {tag}
          </span>
        ))}
        <span className="ml-auto flex shrink-0 gap-[9px] pl-[8px]">
          <span className="flex size-[36px] items-center justify-center rounded-full border-[0.5px] border-star-soft bg-star-ghost text-star">
            <AppIcon d={ICON.grid} size={18} />
          </span>
          <span className="flex size-[36px] items-center justify-center rounded-full border-[0.5px] border-mockup-ink/14 text-mockup-ink/70">
            <AppIcon d={ICON.list} size={18} />
          </span>
        </span>
      </div>
      <div className="flex items-center" style={{ marginTop: labelGap }}>
        <span className="font-pixel text-[11px] leading-[14px] tracking-[0.16em] whitespace-pre text-mockup-ink-ghost">
          {"TODAS LAS PÁGINAS  "}
          <span className="text-star">{notebook.pages.length}</span>
        </span>
        <span aria-hidden="true" className="mx-[12px] h-px flex-1 bg-mockup-hairline" />
        <span className="flex h-[30px] items-center gap-[6px] rounded-full border-[0.5px] border-mockup-ink/14 px-[11px] font-sans text-[12px] text-mockup-ink-soft">
          <AppIcon d={ICON.clock} size={13} />
          Reciente
        </span>
      </div>
    </div>
  );
}
