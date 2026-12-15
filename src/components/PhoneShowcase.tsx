"use client";

import MockupStarfield from "./MockupStarfield";
import { useSyncedAnimationDelay } from "./HomeMockup";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { asset, mockupCover } from "@/lib/assets";

/**
 * Portrait phone renders of the app, laid out on a fixed 360 x 760 design
 * canvas and scaled to the screen they fill. `PhoneScreen` draws one section
 * (Inicio, Cuadernos, Constelación); `PhoneNavBar` draws the floating bottom
 * bar, which the showcase keeps above the screen layers so it stays put while
 * they change, as in the app. Labels follow the current app strings; accent
 * and surface theme come from the enclosing scope. Depictions only.
 */

export type PhoneScreenId = "inicio" | "cuadernos" | "constelacion";

const DESIGN_W = 360;
const DESIGN_H = 760;

const TEAL = "#176B62"; // fixed "Retomar" color in ContinueWritingCard
const WASH = "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.85))";
const COVER_WASH = "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.55))";

const RECENT = [
  { title: "Mi vida", meta: "6 PÁG · HOY", cover: mockupCover("cover_diario.png") },
  { title: "Historias", meta: "3 PÁG · HOY", cover: mockupCover("cover_historias.png") },
];

const NOTEBOOKS = [
  { title: "Mi vida", pages: 6, edited: "EDITADO AHORA", cover: mockupCover("cover_diario.png") },
  { title: "Historias", pages: 3, edited: "EDITADO HACE 4 H", cover: mockupCover("cover_historias.png") },
  { title: "Viaje al campo", pages: 7, edited: "EDITADO HACE 1 D", cover: mockupCover("forest.png") },
  { title: "Tecnología", pages: 9, edited: "EDITADO HACE 3 D", cover: mockupCover("cover_codigo.png") },
  { title: "Compras", pages: 3, edited: "EDITADO HACE 5 D", cover: mockupCover("cover_compras.png") },
  { title: "Proyectos", pages: 5, edited: "EDITADO HACE 6 D", cover: mockupCover("cover_arquitectura.png") },
];

function StatusBar() {
  return (
    <div className="flex h-[28px] items-center justify-between px-[18px] pt-[4px]">
      <span className="text-[11px] font-semibold text-mockup-ink-soft">9:41</span>
      <span className="flex items-center gap-[5px] text-mockup-ink-soft">
        <svg width="15" height="11" viewBox="0 0 18 12" fill="currentColor" aria-hidden><rect x="0" y="7" width="3" height="5" rx="1" /><rect x="5" y="4" width="3" height="8" rx="1" /><rect x="10" y="1" width="3" height="11" rx="1" /></svg>
        <svg width="14" height="11" viewBox="0 0 16 12" fill="currentColor" aria-hidden><path d="M8 11l7-8a10 10 0 0 0-14 0z" /></svg>
        <svg width="20" height="11" viewBox="0 0 24 12" fill="none" aria-hidden><rect x="1" y="1.5" width="19" height="9" rx="2.5" stroke="currentColor" strokeOpacity="0.6" /><rect x="2.5" y="3" width="14" height="6" rx="1.2" fill="currentColor" /><rect x="21" y="4" width="2" height="4" rx="1" fill="currentColor" fillOpacity="0.6" /></svg>
      </span>
    </div>
  );
}

function BreathingBorder({ w, h, radius = 16, stroke = 2 }: { w: number; h: number; radius?: number; stroke?: number }) {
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

function Stamp({ children }: { children: React.ReactNode }) {
  return <p className="font-[family-name:var(--font-pixel)] text-[10px] tracking-[0.28em] text-star">{children}</p>;
}

function PhoneInicio() {
  return (
    <>
      <StatusBar />

      <div className="absolute top-[54px] right-[20px] left-[24px]">
        <p className="font-[family-name:var(--font-pixel)] text-[10px] tracking-[0.28em] text-mockup-ink-soft">
          MIÉRCOLES <span className="text-star">· 26 DE AGOSTO</span>
        </p>
        <h3 className="mt-[20px] font-[family-name:var(--font-serif)] text-[39px] leading-[40px] font-light tracking-[-0.035em] text-mockup-ink">
          Buenas <span className="text-star italic">tardes</span>
        </h3>
        <p className="shimmer-accent mt-[13px] font-[family-name:var(--font-serif)] text-[16px] leading-[20px] italic">
          La memoria es poco fiable. Las notas no.
        </p>
      </div>

      <div className="absolute top-[188px] right-[20px] left-[24px] flex items-center justify-between">
        {[
          ["10", "CUADERNOS"],
          ["3.214", "PALABRAS"],
          ["41", "PÁGINAS"],
        ].map(([value, label], index) => (
          <div key={label} className="flex items-center">
            {index > 0 && <span className="mr-[30px] h-[24px] w-px bg-mockup-panel" />}
            <span className="w-[74px] text-center">
              <span className="block font-[family-name:var(--font-serif)] text-[22px] leading-[24px] text-mockup-ink">{value}</span>
              <span className="mt-[5px] block font-[family-name:var(--font-pixel)] text-[8px] tracking-[0.2em] text-mockup-ink-ghost">{label}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="absolute top-[247px] right-[20px] left-[24px] flex items-center">
        <span className="font-[family-name:var(--font-pixel)] text-[10px] tracking-[0.25em] text-mockup-ink-ghost">ÚLTIMOS CUADERNOS</span>
        <span className="ml-[12px] h-px flex-1 bg-mockup-panel" />
      </div>

      <div className="absolute top-[279px] left-[24px] flex gap-[14px]">
        {RECENT.map((notebook) => (
          <div key={notebook.title} className="relative h-[188px] w-[146px] shrink-0 overflow-hidden rounded-[14px] bg-cosmos-smoke">
            <span className="absolute inset-0" style={{ background: notebook.cover }} />
            <span className="absolute inset-x-0 bottom-0 h-[112px]" style={{ background: WASH }} />
            <span className="absolute right-[14px] bottom-[31px] left-[14px] line-clamp-2 font-[family-name:var(--font-serif)] text-[17px] leading-[19px] font-light text-white">
              {notebook.title}
            </span>
            <span className="absolute bottom-[15px] left-[14px] font-[family-name:var(--font-pixel)] text-[8px] tracking-[0.11em] text-white/65">
              {notebook.meta}
            </span>
            <BreathingBorder w={146} h={188} radius={14} stroke={1.5} />
          </div>
        ))}
      </div>

      <div className="absolute top-[487px] right-[24px] left-[24px]">
        <div className="paper-grain rounded-[15px] px-[18px] pt-[16px] pb-[14px] shadow-[0_14px_30px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-[9px]">
            <span className="breathe-dot h-[6px] w-[6px] rounded-full bg-star shadow-[0_0_8px_var(--color-star)]" />
            <span className="font-[family-name:var(--font-pixel)] text-[9px] tracking-[0.22em] text-paper-ink-soft/75">CONTINUAR ESCRIBIENDO</span>
          </div>
          <p className="mt-[12px] text-center font-[family-name:var(--font-serif)] text-[21px] leading-[24px] text-paper-ink italic">
            Domingo en la playa
          </p>
          <p className="mt-[8px] line-clamp-2 text-[11.5px] leading-[17px] text-paper-ink-soft">
            El agua estaba fría, pero valió la pena. Mañana quiero volver temprano para ver el amanecer.
          </p>
          <div className="mt-[12px] border-t border-dashed border-paper-ink/20" />
          <div className="mt-[10px] flex items-center justify-between">
            <span className="truncate font-[family-name:var(--font-pixel)] text-[8px] tracking-[0.09em] text-paper-ink-soft/40">MI VIDA · HOY · 18:40</span>
            <span className="ml-[8px] flex shrink-0 items-center gap-[4px] text-[11px] font-semibold" style={{ color: TEAL }}>
              Retomar
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full border-[0.5px] border-mockup-hairline bg-mockup-panel text-mockup-ink-soft">
      {children}
    </span>
  );
}

function LayoutButton({ on, children }: { on?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`flex h-[28px] w-[28px] items-center justify-center rounded-[8px] ${on ? "text-star" : "text-mockup-ink-ghost"}`}
      style={on ? { backgroundColor: "var(--color-star-ghost)" } : undefined}
    >
      {children}
    </span>
  );
}

function PageSeal({ count }: { count: number }) {
  return (
    <span className="flex min-w-[30px] flex-col items-center rounded-[6px] border-[0.5px] border-paper-ink-soft/30 bg-paper-ink/[0.04] px-[6px] py-[3px]">
      <span className="font-[family-name:var(--font-serif)] text-[13px] leading-[13px] font-medium text-paper-ink italic">{count}</span>
      <span className="font-[family-name:var(--font-pixel)] text-[8px] leading-[9px] tracking-[0.16em] text-paper-ink-soft/40">PÁG</span>
    </span>
  );
}

function PhoneCuadernos() {
  return (
    <>
      <StatusBar />

      {/* Banner: stamp and title on the left, tips and search on the right */}
      <div className="absolute top-[40px] right-[16px] flex gap-[8px]">
        <IconCircle>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="9.5" /><path d="M12 11v5" /><circle cx="12" cy="7.6" r="0.6" fill="currentColor" stroke="none" /></svg>
        </IconCircle>
        <IconCircle>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" /></svg>
        </IconCircle>
      </div>
      <div className="absolute top-[52px] left-[24px]">
        <Stamp>BIBLIOTECA · 10 CUADERNOS</Stamp>
        <h1 className="mt-[14px] font-[family-name:var(--font-serif)] text-[38px] leading-[42px] font-light text-mockup-ink italic">Cuadernos</h1>
      </div>

      {/* Sort and layout strip */}
      <div className="absolute top-[150px] right-[16px] left-[16px] flex items-center justify-between">
        <span className="flex rounded-full border-[0.5px] border-mockup-hairline bg-mockup-panel p-[3px] text-[11px]">
          <span className="rounded-full px-[12px] py-[5px] font-medium text-star" style={{ backgroundColor: "var(--color-star-ghost)" }}>Recientes</span>
          <span className="px-[12px] py-[5px] text-mockup-ink-ghost">A-Z</span>
        </span>
        <span className="flex gap-[2px] rounded-[10px] border-[0.5px] border-mockup-hairline bg-mockup-panel p-[2px]">
          <LayoutButton>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="3" y="3" width="8" height="11" rx="1.5" /><rect x="13" y="3" width="8" height="7" rx="1.5" /><rect x="3" y="16" width="8" height="5" rx="1.5" /><rect x="13" y="12" width="8" height="9" rx="1.5" /></svg>
          </LayoutButton>
          <LayoutButton on>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>
          </LayoutButton>
          <LayoutButton>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M4 6h16v2.4H4zM4 10.8h16v2.4H4zM4 15.6h16v2.4H4z" /></svg>
          </LayoutButton>
        </span>
      </div>

      {/* Two column grid of notebook cards (GridCells.Fixed on phones) */}
      <div className="absolute top-[200px] right-[16px] left-[16px] grid grid-cols-2 gap-[12px]">
        {NOTEBOOKS.map((notebook) => (
          <div key={notebook.title} className="paper-grain relative overflow-hidden rounded-[14px]">
            <div className="relative aspect-[16/10]">
              <span className="absolute inset-0" style={{ background: notebook.cover }} />
              <span className="absolute inset-0" style={{ background: COVER_WASH }} />
              <span className="absolute top-[10px] left-[12px] font-[family-name:var(--font-pixel)] text-[9px] tracking-[0.18em] text-star">✦ CUADERNO</span>
              <span className="absolute right-[12px] bottom-[10px] left-[12px] line-clamp-2 font-[family-name:var(--font-serif)] text-[16px] leading-[18px] font-light tracking-[-0.018em] text-white">
                {notebook.title}
              </span>
            </div>
            <div className="flex items-center px-[12px] py-[9px]">
              <PageSeal count={notebook.pages} />
              <span className="mx-[8px] h-[3px] w-[3px] rounded-full bg-paper-ink-soft/40" />
              <span className="truncate font-[family-name:var(--font-pixel)] text-[9px] tracking-[0.1em] text-paper-ink-soft/40">{notebook.edited}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* A compact sky for the phone constellation: a few notebooks with their
   pages around them, in the same notebook colors as the tablet render. */
const SKY_NODES = [
  { x: 112, y: 92, r: 9, color: "#7553df", label: "Tecnología" },
  { x: 236, y: 70, r: 8, color: "#c9d94d", label: "Historias" },
  { x: 286, y: 176, r: 8, color: "#70bce9", label: "Inolvidable" },
  { x: 176, y: 196, r: 10, color: "#7541d1", label: "Proyectos" },
  { x: 80, y: 252, r: 9, color: "#7ed6ce", label: "Mi vida" },
  { x: 250, y: 286, r: 9, color: "#70d2cb", label: "Viaje al campo" },
  { x: 152, y: 330, r: 8, color: "#d796d4", label: "Compras" },
];

const SKY_LINKS: Array<[number, number]> = [
  [0, 3], [1, 3], [1, 2], [3, 5], [3, 4], [4, 6], [5, 6], [2, 5],
];

/* Pages orbiting each notebook, as offsets from its centre. */
const PAGE_OFFSETS: Array<[number, number]> = [
  [-30, -18], [26, -22], [-22, 26], [30, 20],
];

function PhoneSky() {
  return (
    <svg className="absolute top-[232px] left-0" width={360} height={380} viewBox="0 0 360 380" aria-hidden>
      <g className="text-mockup-ink/15" stroke="currentColor" strokeWidth="0.8">
        {SKY_LINKS.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={SKY_NODES[a].x} y1={SKY_NODES[a].y} x2={SKY_NODES[b].x} y2={SKY_NODES[b].y} />
        ))}
        {SKY_NODES.flatMap((node, index) =>
          PAGE_OFFSETS.slice(0, 2 + (index % 3)).map(([dx, dy]) => (
            <line key={`${index}-${dx}-${dy}`} x1={node.x} y1={node.y} x2={node.x + dx} y2={node.y + dy} />
          )),
        )}
      </g>
      {SKY_NODES.flatMap((node, index) =>
        PAGE_OFFSETS.slice(0, 2 + (index % 3)).map(([dx, dy]) => (
          <circle key={`p-${index}-${dx}-${dy}`} cx={node.x + dx} cy={node.y + dy} r="2.4" fill={node.color} opacity=".9" />
        )),
      )}
      {SKY_NODES.map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r={node.r + 7} fill={node.color} opacity=".16" />
          <circle cx={node.x} cy={node.y} r={node.r} fill={node.color} />
          <text x={node.x} y={node.y + node.r + 13} textAnchor="middle" className="fill-mockup-ink/80" fontSize="8.5">
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ToolButton({ on, children }: { on?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`flex h-[34px] w-[34px] items-center justify-center rounded-[11px] border ${
        on ? "border-star/50 bg-star/10 text-star" : "border-mockup-hairline bg-mockup-panel text-mockup-ink-soft"
      }`}
    >
      {children}
    </span>
  );
}

function PhoneConstelacion() {
  return (
    <>
      <StatusBar />

      <div className="absolute top-[44px] right-[16px] left-[20px]">
        <Stamp>NODOS · VÍNCULOS</Stamp>
        <h1 className="mt-[12px] font-[family-name:var(--font-serif)] text-[32px] leading-[36px] font-light text-mockup-ink">
          Tu <span className="text-star italic">constelación</span>
        </h1>
        <div className="mt-[8px] flex items-center justify-between">
          <p className="font-[family-name:var(--font-serif)] text-[13px] font-semibold text-mockup-ink-ghost italic">Ideas que se encuentran solas.</p>
          <span className="flex gap-[6px]">
            <ToolButton on>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8Z" /><circle cx="7" cy="7" r="1" /></svg>
            </ToolButton>
            <ToolButton>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><circle cx="12" cy="12" r="3" /><circle cx="19" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><path d="m12 9 5-2M7 16l5-2" /></svg>
            </ToolButton>
            <ToolButton>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" /><circle cx="12" cy="12" r="3" /></svg>
            </ToolButton>
          </span>
        </div>

        <div className="mt-[14px] flex w-fit items-center gap-[14px] rounded-full border-[0.5px] border-mockup-hairline bg-cosmos-void/55 px-[14px] py-[7px]">
          {[
            ["10", "CUADERNOS"],
            ["41", "PÁGINAS"],
            ["3", "ETIQUETAS"],
          ].map(([value, label], index) => (
            <span key={label} className="flex items-center gap-[14px]">
              {index > 0 && <span className="h-[20px] w-px bg-mockup-panel" />}
              <span className="text-center">
                <span className="block font-[family-name:var(--font-serif)] text-[16px] leading-[18px] text-mockup-ink">{value}</span>
                <span className="font-[family-name:var(--font-pixel)] text-[8px] tracking-[0.2em] text-mockup-ink-ghost">{label}</span>
              </span>
            </span>
          ))}
        </div>

        <div className="mt-[12px] flex items-center gap-[8px] rounded-full border border-mockup-hairline bg-mockup-panel px-[14px] py-[9px] text-[11px] text-mockup-ink-ghost">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" /></svg>
          Buscar nodo, página o etiqueta…
        </div>
      </div>

      <PhoneSky />

      <div className="absolute right-[16px] bottom-[120px] left-[16px] flex flex-wrap items-center justify-center gap-x-[14px] gap-y-[6px] rounded-[18px] border border-mockup-hairline bg-cosmos-void/80 px-[14px] py-[9px] text-[9.5px] text-mockup-ink-soft">
        <span className="flex items-center gap-[5px]"><i className="h-[8px] w-[8px] rounded-full bg-gradient-to-br from-[#7d67e8] via-[#7ed6ce] to-[#e59bcf]" />Cuaderno</span>
        <span className="flex items-center gap-[5px]"><i className="h-[6px] w-[6px] rounded-full bg-star" />Página</span>
        <span className="flex items-center gap-[5px]"><i className="h-[8px] w-[8px] rounded-full bg-[#e4ad59]" />#etiqueta</span>
        <span className="flex items-center gap-[5px]"><i className="h-px w-[16px] bg-star/45" />Backlink</span>
        <span className="flex items-center gap-[5px]"><i className="w-[16px] border-t border-dotted border-[#9f8de9]" />Enlaces en común</span>
      </div>
    </>
  );
}

export function PhoneScreen({ screen, active = true }: { screen: PhoneScreenId; active?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-cosmos-void font-[family-name:var(--font-sans)] text-mockup-ink">
      <MockupStarfield active={active} className="absolute inset-0 h-full w-full" />
      <ScaledCanvas width={DESIGN_W} height={DESIGN_H}>
        {screen === "cuadernos" ? <PhoneCuadernos /> : screen === "constelacion" ? <PhoneConstelacion /> : <PhoneInicio />}
      </ScaledCanvas>
    </div>
  );
}

/* Bottom bar icons, in the order of the app's sections: Inicio (the star),
   Cuadernos (Outlined.Book), Constelación (Outlined.Grain) and Tu historia
   (HistoryConstellationIcon, a month grid). */
const NAV_ICONS = [
  <svg key="inicio" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
  </svg>,
  <svg key="cuadernos" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
    <path d="M9 3v7l2-1.5L13 10V3" />
  </svg>,
  <svg key="constelacion" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    {[[6, 6], [14, 6], [10, 10], [18, 10], [6, 14], [14, 14], [10, 18], [18, 18]].map(([cx, cy]) => (
      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.7" />
    ))}
  </svg>,
  <svg key="historia" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
    <path d="M8 14h2M14 14h2M8 18h2M14 18h2" />
  </svg>,
];

const NAV_INDEX: Record<PhoneScreenId, number> = { inicio: 0, cuadernos: 1, constelacion: 2 };

export function PhoneNavBar({ screen }: { screen: PhoneScreenId }) {
  const activeIndex = NAV_INDEX[screen];

  return (
    <ScaledCanvas width={DESIGN_W} height={DESIGN_H} className="pointer-events-none">
      <span
        className="absolute top-[650px] left-[14px] h-[52px] w-[52px] overflow-hidden rounded-full border border-mockup-hairline shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
        style={{ background: `url('${asset("/mockups/abril_avatar.webp")}') center/cover` }}
      />

      <div className="absolute top-[648px] left-[76px] flex h-[58px] w-[204px] items-center justify-around rounded-full border border-mockup-hairline bg-cosmos-smoke/95 px-[8px] shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
        {NAV_ICONS.map((icon, index) => (
          <span
            key={index}
            className={`flex h-[44px] w-[42px] items-center justify-center rounded-full ${
              index === activeIndex ? "bg-star/[0.09] text-star drop-shadow-[0_0_9px_var(--color-star)]" : "text-mockup-ink-ghost"
            }`}
          >
            {icon}
          </span>
        ))}
      </div>

      <span className="absolute top-[648px] right-[12px] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-star text-mockup-on-accent shadow-[0_10px_28px_rgba(0,0,0,0.5)]">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden><path d="M12 4v16M4 12h16" /></svg>
        <svg className="absolute -top-[13px] left-1/2 -translate-x-1/2 text-star" width="15" height="8" viewBox="0 0 15 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m2 6 5.5-4L13 6" /></svg>
      </span>

      {/* Gesture navigation handle */}
      <span className="absolute bottom-[10px] left-1/2 h-[4px] w-[108px] -translate-x-1/2 rounded-full bg-mockup-ink-soft" />
    </ScaledCanvas>
  );
}
