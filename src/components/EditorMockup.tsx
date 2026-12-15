import type { ReactNode } from "react";
import { AppIcon, SystemBars } from "@/components/ui/DeviceFrame";
import { cx } from "@/components/ui/cx";
import {
  DEMO_TAGS,
  demoBacklinksTo,
  demoDate,
  demoLinksFrom,
  demoLinkTitle,
  demoPage,
  type DemoPage,
  type DemoPageId,
} from "@/lib/demoContent";

/**
 * EditorMockup: the app's page editor as a coded render, in its two layouts.
 *
 *   EditorSheet   a phone, and a tablet held upright: the whole screen is the
 *                 sheet, with the tags under the title and the cloud and ✦ on
 *                 the paper. `slash` adds the block being written, with the
 *                 `/` typed and its menu open.
 *   EditorTablet  a tablet held sideways: page sidebar on the left (actions,
 *                 facts, tags, references) and the paper on the right.
 *
 * Both are drawn in the app's dp, one CSS pixel each, so place them inside a
 * ScaledCanvas within a device frame. Server rendered, no JavaScript. Values
 * come from BookDetailScreen.kt, BlockEditor.kt, PageFormatToolbar.kt and
 * PageSidebar.kt, checked against the captures. Decorative: describe the scene
 * with a `role="img"` wrapper.
 */

/** Material icons the editor uses, as path data on a 24 unit grid. */
const ICON = {
  back: "M20 11H7.83l5.59-5.59L12 4l-8 8l8 8l1.41-1.41L7.83 13H20v-2z",
  cloud:
    "M12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5l1.53.11c1.56.1 2.78 1.41 2.78 2.96c0 1.65-1.35 3-3 3H6c-2.21 0-4-1.79-4-4c0-2.05 1.53-3.76 3.56-3.97l1.07-.11l.5-.95C8.08 7.14 9.94 6 12 6m0-2C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5c0-2.64-2.05-4.78-4.65-4.96C18.67 6.59 15.64 4 12 4z",
  cloudDone:
    "M19.35 10.04C18.67 6.59 15.64 4 12 4C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5c0-2.64-2.05-4.78-4.65-4.96zM19 18L6 18c-2.21 0-4-1.79-4-4c0-2.05 1.53-3.76 3.56-3.97l1.07-.11l.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5l1.53.11c1.56.1 2.78 1.41 2.78 2.96c0 1.65-1.35 3-3 3zM10 14.18l-2.09-2.09L6.5 13.5L10 17l6.01-6.01l-1.41-1.41z",
  close:
    "M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z",
  add: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
  mic: "M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zM17.3 11c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11L5 11c0 3.41 2.72 6.23 6 6.72L11 21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z",
  link: "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4L11 7L7 7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9L7 15.1c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2L8 11v2zM17 7h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4L13 17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z",
  title: "M5 4v3h5.5v12h3V7H19V4z",
  bullets:
    "M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5s1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5zM4 4.5c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5S5.5 6.83 5.5 6S4.83 4.5 4 4.5zM4 16.5c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5s1.5-.68 1.5-1.5s-.67-1.5-1.5-1.5zM7 19h14v-2L7 17v2zM7 13h14v-2L7 11v2zM7 5v2h14L21 5L7 5z",
  numbers:
    "M2 17h2v.5L3 17.5v1h1v.5L2 19v1h3v-4L2 16v1zM3 8h1L4 4L2 4v1h1v3zM2 11h1.8L2 13.1v.9h3v-1L3.2 13L5 10.9L5 10L2 10v1zM7 5v2h14L21 5L7 5zM7 19h14v-2L7 17v2zM7 13h14v-2L7 11v2z",
  checkbox:
    "M19 3L5 3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2L21 5c0-1.1-.9-2-2-2zM19 19L5 19L5 5h14v14zM17.99 9l-1.41-1.42l-6.59 6.59l-2.58-2.57l-1.42 1.41l4 3.99z",
  quote: "M6 17h3l2-4L11 7L5 7v6h3zM14 17h3l2-4L19 7h-6v6h3z",
  code: "M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6l6 6l1.4-1.4zM14.6 16.6l4.6-4.6l-4.6-4.6L16 6l6 6l-6 6l-1.4-1.4z",
  rule: "M4 11h16v2h-16z",
  alignLeft:
    "M15 15L3 15v2h12v-2zM15 7L3 7v2h12L15 7zM3 13h18v-2L3 11v2zM3 21h18v-2L3 19v2zM3 3v2h18L21 3L3 3z",
  alignCenter:
    "M7 15v2h10v-2L7 15zM3 21h18v-2L3 19v2zM3 13h18v-2L3 11v2zM7 7v2h10L17 7L7 7zM3 3v2h18L21 3L3 3z",
  alignRight:
    "M3 21h18v-2L3 19v2zM9 17h12v-2L9 15v2zM3 13h18v-2L3 11v2zM9 9h12L21 7L9 7v2zM3 3v2h18L21 3L3 3z",
  color:
    "M2 20h20v4H2V20zM5.49 17h2.42l1.27-3.58h5.65L16.09 17h2.42L13.25 3h-2.5L5.49 17zM9.91 11.39l2.03-5.79h.12l2.03 5.79H9.91z",
  book: "M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z",
  connections:
    "M15 16l0 1.26l-6-3l0-3.17l2.7-3.09l4.3 0l0-6l-6 0l0 4.9l-2.7 3.1l-4.3 0l0 6l5 0l7 3.5l0 2.5l6 0l0-6z",
  lockOpen:
    "M12 17c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2zM18 8h-1L17 6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1c1.71 0 3.1 1.39 3.1 3.1v2L6 8c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2L20 10c0-1.1-.9-2-2-2zM18 20L6 20L6 10h12v10z",
  share:
    "M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81c1.66 0 3-1.34 3-3s-1.34-3-3-3s-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65c0 1.61 1.31 2.92 2.92 2.92c1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z",
  pdf: "M20 2L8 2c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2L22 4c0-1.1-.9-2-2-2zM11.5 9.5c0 .83-.67 1.5-1.5 1.5L9 11v2L7.5 13L7.5 7L10 7c.83 0 1.5.67 1.5 1.5v1zM16.5 11.5c0 .83-.67 1.5-1.5 1.5h-2.5L12.5 7L15 7c.83 0 1.5.67 1.5 1.5v3zM20.5 8.5L19 8.5v1h1.5L20.5 11L19 11v2h-1.5L17.5 7h3v1.5zM9 9.5h1v-1L9 8.5v1zM4 6L2 6v14c0 1.1.9 2 2 2h14v-2L4 20L4 6zM14 11.5h1v-3h-1v3z",
} as const;

/**
 * Commands of the `/` menu that fit its height, in the app's order. The rest
 * (quote, rule, code, paragraph, checkbox, date, time, link, image, columns)
 * are a scroll away, in the app as here.
 */
const SLASH_COMMANDS = [
  { trigger: "h1", label: "Encabezado 1", icon: ICON.title },
  { trigger: "h2", label: "Encabezado 2", icon: ICON.title },
  { trigger: "h3", label: "Encabezado 3", icon: ICON.title },
  { trigger: "lista", label: "Lista", icon: ICON.bullets },
  { trigger: "numerada", label: "Lista numerada", icon: ICON.numbers },
] as const;

/* ---------------------------------------------------------------- paper */

function PageTitle({ children }: { children: ReactNode }) {
  return (
    <p className="text-center font-serif text-[30px] leading-[34px] font-light italic">
      {children}
    </p>
  );
}

/**
 * The blocks of a page. Lines are 28dp tall; the app trims the first and last
 * line of every block, so consecutive blocks sit closer than that.
 */
function PageBody({ page, children }: { page: DemoPage; children?: ReactNode }) {
  return (
    <div className="font-serif text-[16px] leading-[28px] text-pretty [&>*+*]:-mt-[6.3px]">
      {page.paragraphs.map((runs, index) => (
        <p key={index}>
          {runs.map((run) =>
            typeof run === "string" ? (
              run
            ) : (
              <span
                key={run.link}
                className="text-star underline decoration-1 underline-offset-[3px]"
              >
                {demoLinkTitle(run.link)}
              </span>
            ),
          )}
        </p>
      ))}
      {children}
    </div>
  );
}

function TagChip({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center rounded-full border-[0.5px] border-paper-ink-soft/25 px-[10px] py-[4px] text-[12px]">
      {children}
    </span>
  );
}

/* -------------------------------------------------------------- toolbar */

const separator = <span className="mx-[6px] h-[18px] w-[0.5px] shrink-0 bg-mockup-ink/18" />;

function ToolbarButton({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={cx(
        "relative flex h-[36px] w-[38px] shrink-0 items-center justify-center text-[15px] font-semibold",
        active ? "scale-[1.12] text-star" : "text-mockup-ink/85",
      )}
    >
      {children}
      {active ? (
        <span className="absolute bottom-0 h-[2px] w-[22px] rounded-full bg-star" />
      ) : null}
    </span>
  );
}

/**
 * The floating format bar. It scrolls sideways when the sheet is narrower than
 * its buttons, so on a small screen the last ones wait past the edge.
 */
function FormatToolbar({ className }: { className?: string }) {
  return (
    <div
      className={cx(
        "absolute overflow-hidden rounded-full border-[0.5px] border-mockup-ink/15 bg-cosmos-dust px-[10px] py-[6px]",
        className,
      )}
    >
      <div className="flex items-center overflow-hidden">
        <ToolbarButton>
          <AppIcon d={ICON.mic} size={18} />
        </ToolbarButton>
        <ToolbarButton>
          <AppIcon d={ICON.link} size={18} />
        </ToolbarButton>
        <ToolbarButton>
          <span className="font-medium">/</span>
        </ToolbarButton>
        {separator}
        <ToolbarButton>
          <span className="font-bold">B</span>
        </ToolbarButton>
        <ToolbarButton>
          <span className="italic">I</span>
        </ToolbarButton>
        <ToolbarButton>
          <span className="underline">U</span>
        </ToolbarButton>
        <ToolbarButton>
          <span className="line-through">S</span>
        </ToolbarButton>
        {separator}
        <ToolbarButton>H2</ToolbarButton>
        <ToolbarButton>H3</ToolbarButton>
        {[ICON.bullets, ICON.numbers, ICON.checkbox, ICON.quote, ICON.code, ICON.rule].map((d) => (
          <ToolbarButton key={d}>
            <AppIcon d={d} size={18} />
          </ToolbarButton>
        ))}
        {separator}
        <ToolbarButton active>
          <AppIcon d={ICON.alignLeft} size={18} />
        </ToolbarButton>
        <ToolbarButton>
          <AppIcon d={ICON.alignCenter} size={18} />
        </ToolbarButton>
        <ToolbarButton>
          <AppIcon d={ICON.alignRight} size={18} />
        </ToolbarButton>
        {separator}
        <ToolbarButton>Aa</ToolbarButton>
        <ToolbarButton>
          <AppIcon d={ICON.color} size={18} />
        </ToolbarButton>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- slash menu */

/**
 * The block being written: the caret after a `/`, and the command menu right
 * under it. `data-slash` hooks let a scene play it once as it reveals
 * (globals.css, 1b); at rest, and without JavaScript, the menu is open.
 */
function SlashBlock() {
  return (
    <div className="relative">
      <p data-slash="hint" className="absolute inset-0">
        <Caret />
        <span className="text-paper-ink-soft/31">Escribe aquí o usa &quot;/&quot; para comandos…</span>
      </p>
      <p data-slash="typed">
        /<Caret />
      </p>
      <SlashMenu />
    </div>
  );
}

function Caret() {
  return <span className="mr-[1px] inline-block h-[20px] w-[2px] translate-y-[4px] bg-star" />;
}

function SlashMenu() {
  return (
    <div
      data-slash="menu"
      className="absolute top-[34px] -left-[8px] z-10 h-[300px] w-[min(420px,100%+16px)] origin-top overflow-hidden rounded-[16px] border-[0.5px] border-star/22 bg-[#0e0e14] py-[6px] font-sans leading-[normal] text-mockup-ink"
    >
      <div className="flex items-center border-b-[0.5px] border-mockup-ink/7 pt-[6px] pr-[14px] pb-[8px] pl-[16px]">
        <span className="text-[12px] text-star">✦</span>
        <span className="ml-[8px] font-pixel text-[12px] tracking-[3px] text-star">COMANDOS</span>
        <span className="ml-auto text-[10px] text-mockup-ink/30">escribe para filtrar</span>
      </div>
      <p className="pt-[12px] pr-[14px] pb-[4px] pl-[16px] font-pixel text-[11px] tracking-[2.5px] text-star/70">
        FORMATO
      </p>
      {SLASH_COMMANDS.map(({ trigger, label, icon }) => (
        <div key={trigger} className="mx-[8px] my-[2px] flex items-center gap-[12px] px-[8px] py-[6px]">
          <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[8px] border-[0.5px] border-mockup-ink/10 bg-mockup-ink/5 text-mockup-ink/78">
            <AppIcon d={icon} size={17} />
          </span>
          <span className="text-[14px] text-mockup-ink/90">{label}</span>
          <span className="ml-auto font-pixel text-[11px] tracking-[0.5px] text-mockup-ink/32">
            /{trigger}
          </span>
        </div>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------- layouts */

/**
 * The sheet that fills a phone (or an upright tablet). It takes the width of
 * its canvas and wraps its text to it, as the app does.
 *
 * `scrolled` is how far the page has been scrolled, as a CSS length: the title
 * and text slide up under the fixed back arrow, cloud and ✦.
 */
export function EditorSheet({
  page: pageId,
  slash = false,
  scrolled = "0px",
}: {
  page: DemoPageId;
  slash?: boolean;
  scrolled?: string;
}) {
  const page = demoPage(pageId);
  return (
    <div className="absolute inset-0 bg-cosmos-void leading-[normal]">
      <div className="paper-grain absolute inset-[6px] overflow-hidden rounded-[12px]">
        <div className="px-[24px]" style={{ paddingTop: `calc(44px - ${scrolled})` }}>
          <PageTitle>{page.title}</PageTitle>

          <div className="mt-[20px] flex flex-wrap gap-[6px]">
            {page.tags.map((tag) => (
              <TagChip key={tag}>
                <span
                  className="mr-[6px] size-[6px] rounded-full"
                  style={{ backgroundColor: DEMO_TAGS[tag] }}
                />
                {tag}
                <AppIcon d={ICON.close} size={11} className="ml-[6px] text-paper-ink-soft/60" />
              </TagChip>
            ))}
            <TagChip>
              <AppIcon d={ICON.add} size={11} className="mr-[4px] text-paper-ink-soft" />
              <span className="text-paper-ink-soft">etiqueta</span>
            </TagChip>
          </div>

          <div className="mt-[12px] mb-[20px] h-[0.5px] bg-paper-rule" />

          <PageBody page={page}>{slash ? <SlashBlock /> : null}</PageBody>
        </div>
      </div>

      {/* Fixed chrome, on the paper */}
      <AppIcon d={ICON.back} size={20} className="absolute top-[18px] left-[18px] text-paper-ink" />
      <AppIcon
        d={ICON.cloud}
        size={18}
        className="absolute top-[19px] right-[59px] text-paper-ink-soft/55"
      />
      <span className="absolute top-[8px] right-[8px] flex size-[40px] items-center justify-center text-[20px] leading-none text-star">
        ✦
      </span>

      <FormatToolbar className="inset-x-[16px] bottom-[24px]" />
    </div>
  );
}

function SidebarLabel({ children }: { children: ReactNode }) {
  return <p className="font-pixel text-[10px] tracking-[2px] text-mockup-ink/40">{children}</p>;
}

function SidebarReference({ children }: { children: ReactNode }) {
  return (
    <p className="my-[3px] flex items-center gap-[8px] rounded-[6px] border-[0.5px] border-mockup-ink/10 bg-mockup-ink/3 px-[10px] py-[8px] font-serif text-[12px] text-mockup-ink/85">
      <AppIcon d={ICON.link} size={13} className="text-star" />
      {children}
    </p>
  );
}

/** The panel beside the paper: the page's actions, facts, tags and links. */
function PageSidebar({ page, words }: { page: DemoPage; words: number }) {
  const backlinks = demoBacklinksTo(page.id);
  const links = demoLinksFrom(page.id);
  return (
    <div className="w-[260px] shrink-0 overflow-hidden border-r-[0.5px] border-mockup-ink/8 px-[18px] py-[20px]">
      <div className="flex items-center">
        <span className="flex size-[36px] shrink-0 items-center justify-center rounded-full border-[0.5px] border-mockup-ink/12 bg-mockup-ink/4 text-mockup-ink/70">
          <AppIcon d={ICON.back} size={18} />
        </span>
        <AppIcon d={ICON.book} size={14} className="mx-[6px] text-mockup-ink/55" />
        <span className="truncate font-pixel text-[12px] tracking-[2px] text-mockup-ink/55">
          PÁGINA DE <span className="font-bold text-star uppercase">{page.notebook.title}</span>
        </span>
      </div>

      <div className="mt-[28px]">
        <SidebarLabel>ACCIONES</SidebarLabel>
        <div className="mt-[6px]">
          {[
            { label: "Conexiones", icon: ICON.connections, count: backlinks.length },
            { label: "Bloqueo de página", icon: ICON.lockOpen },
            { label: "Compartir", icon: ICON.share },
            { label: "Exportar PDF", icon: ICON.pdf },
          ].map(({ label, icon, count }) => (
            <p key={label} className="flex items-center gap-[12px] px-[6px] py-[11px] text-[14px] text-mockup-ink/92">
              <AppIcon d={icon} size={18} className="text-mockup-ink/75" />
              {label}
              {count ? <span className="ml-auto text-[12px] text-star/85">{count}</span> : null}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-[20px]">
        <SidebarLabel>INFORMACIÓN</SidebarLabel>
        <div className="mt-[4px]">
          {[
            ["Creada", demoDate(page.date)],
            ["Palabras", words],
            ["Enlaces", links.length],
          ].map(([label, value]) => (
            <p
              key={label}
              className="flex border-t-[0.5px] border-mockup-ink/8 py-[12px] text-[13px] text-mockup-ink/55"
            >
              {label}
              <span className="ml-auto font-medium text-mockup-ink/95">{value}</span>
            </p>
          ))}
        </div>
      </div>

      <div className="mt-[20px]">
        <div className="flex items-center justify-between">
          <SidebarLabel>ETIQUETAS</SidebarLabel>
          <span className="flex size-[22px] items-center justify-center rounded-full border-[0.5px] border-mockup-ink/12 bg-mockup-ink/4 text-mockup-ink/70">
            <AppIcon d={ICON.add} size={12} />
          </span>
        </div>
        <div className="mt-[6px]">
          {page.tags.map((tag) => (
            <p
              key={tag}
              className="my-[3px] flex items-center gap-[6px] rounded-[6px] border-[0.5px] border-mockup-ink/10 bg-mockup-ink/4 px-[10px] py-[6px] text-[12px] text-mockup-ink/75"
            >
              <span className="size-[6px] rounded-full" style={{ backgroundColor: DEMO_TAGS[tag] }} />#{tag}
              <AppIcon d={ICON.close} size={12} className="ml-auto text-mockup-ink/30" />
            </p>
          ))}
        </div>
      </div>

      <div className="mt-[20px]">
        <SidebarLabel>REFERENCIAS</SidebarLabel>
        <div className="mt-[6px]">
          {links.map((link) => (
            <SidebarReference key={link.id}>{link.title}</SidebarReference>
          ))}
        </div>
      </div>
      <div className="mt-[20px]">
        <SidebarLabel>SE REFERENCIA EN</SidebarLabel>
        <div className="mt-[6px]">
          {backlinks.map((link) => (
            <SidebarReference key={link.id}>{link.title}</SidebarReference>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Words of a page, counted as the app's sidebar counts them. */
function countWords(page: DemoPage): number {
  return page.paragraphs
    .map((runs) => runs.map((run) => (typeof run === "string" ? run : demoLinkTitle(run.link))).join(""))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

/**
 * The page's backlinks at the foot of the paper, above the toolbar, as both
 * layouts draw them: a rule, the label and one card per page that links here
 * (title in the serif, notebook below). Measured on editor.png.
 */
function PaperBacklinks({ page }: { page: DemoPage }) {
  const backlinks = demoBacklinksTo(page.id);
  if (backlinks.length === 0) return null;
  return (
    <div>
      <div className="h-[0.5px] bg-paper-rule" />
      <p className="mt-[16px] font-pixel text-[11px] leading-[14px] tracking-[2.5px] text-paper-ink-soft">
        SE REFERENCIA EN
      </p>
      <div className="mt-[10px] flex flex-col gap-[9.5px]">
        {backlinks.map((link) => (
          <div
            key={link.id}
            className="flex h-[57px] items-center gap-[10px] rounded-[8px] border-[0.75px] border-star/40 bg-star/8 px-[12px]"
          >
            <AppIcon d={ICON.link} size={14} className="text-star" />
            <div className="pl-[2px]">
              <p className="font-serif text-[15px] leading-[20px] font-semibold text-paper-ink">
                {link.title}
              </p>
              <p className="text-[12px] leading-[17px] text-paper-ink-soft/90">{link.notebook.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** One random sequence per seed, so a render always shows the same sky. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The night sky behind the tablet editor, still: the same stars as
 * MockupStarfield (height × 70 / 150 of them, 1 to 5 device pixels across at
 * density 1.5, alpha .15 to .7) without the twinkle or a canvas. Only the
 * margins the panel leaves open get stars, so the markup stays small.
 */
function StillSky({ width, height }: { width: number; height: number }) {
  const random = seeded(20261126);
  const stars = Array.from({ length: Math.round((height * 70) / 150) }, () => ({
    x: random() * width,
    y: random() * height,
    r: (random() * 2 + 0.5) / 1.5,
    a: random() * 0.55 + 0.15,
  })).filter((star) => star.x < 80 || star.y < 32 || star.y > height - 40);
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full text-mockup-ink">
      {stars.map((star, index) => (
        <circle
          key={index}
          cx={star.x.toFixed(1)}
          cy={star.y.toFixed(1)}
          r={star.r.toFixed(2)}
          fill="currentColor"
          opacity={star.a.toFixed(2)}
        />
      ))}
    </svg>
  );
}

/**
 * The editor on a tablet held sideways, `width` × `height` dp (the canvas it
 * fills; 960 × 600 is a small tablet). The navigation rail goes on top as its
 * own layer: `<NavRail activeIndex={1} width={…} height={…} />`. The cloud in
 * the paper's corner has its check: everything is saved.
 */
export function EditorTablet({
  page: pageId,
  width = 960,
  height = 600,
}: {
  page: DemoPageId;
  width?: number;
  height?: number;
}) {
  const page = demoPage(pageId);
  return (
    <div className="absolute inset-0 bg-cosmos-void leading-[normal] text-mockup-ink">
      <StillSky width={width} height={height} />
      <SystemBars device="tablet" />
      <div className="absolute top-[32px] right-[8px] bottom-[40px] left-[80px] flex overflow-hidden rounded-[14px] border-[0.5px] border-mockup-ink/15 bg-cosmos-void">
        <PageSidebar page={page} words={countWords(page)} />
        <div className="relative flex-1">
          <div className="paper-grain absolute top-[8px] right-[16px] bottom-[8px] left-[8px] flex flex-col overflow-hidden rounded-[14px] px-[24px] pt-[28px] pb-[94px]">
            <PageTitle>{page.title}</PageTitle>
            <div className="mt-[20px] flex-1">
              <PageBody page={page} />
            </div>
            <PaperBacklinks page={page} />
          </div>
          <AppIcon
            d={ICON.cloudDone}
            size={18}
            className="absolute top-[19px] right-[31px] text-paper-ink-soft/55"
          />
          <FormatToolbar className="right-[32px] bottom-[24px] left-[24px]" />
        </div>
      </div>
    </div>
  );
}
