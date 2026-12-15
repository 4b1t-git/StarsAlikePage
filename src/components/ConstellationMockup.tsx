"use client";

import { useId, type CSSProperties } from "react";
import MockupStarfield from "./MockupStarfield";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { AppIcon } from "@/components/ui/DeviceFrame";
import {
  DEMO_ACCOUNT,
  DEMO_NOTEBOOKS,
  DEMO_PAGES,
  DEMO_TAGS,
  demoLinksFrom,
} from "@/lib/demoContent";

/**
 * The app's `Tu constelación` screen on a tablet (GraphViewScreen.kt), drawn on
 * a 960 × 600 dp canvas: header, search, the four tools, the legend and the
 * demo account's graph, over the twinkling sky. Used by the Benefits
 * constellation row and the personalization showcase, inside a TabletFrame
 * with `aspect="1280 / 800"` or `"960 / 600"` (same shape). The rail is not
 * part of it: put `<NavRail activeIndex={2} />` on top. Accent and theme come
 * from the enclosing scope (the labels and plain links use the theme ink).
 *
 * The graph follows the app's drawing code at a camera of 0.6 dp per world
 * unit (density 2, zoom 1.2):
 *   star     sparklePath, tip = radius × 1.86, pinch = tip × 0.18;
 *            notebook radius 14, page 5, tag 8; fill and 1.2 ring in its hue
 *   aura     radial light (0 .60, .2 .45, .5 .20, .78 .045, 1 0) of radius
 *            tip × 1.9 for notebooks, tip × 1.55 at 65% for tags, none for pages
 *   colour   notebooks and their pages take the notebook's hue; tags TagIdea
 *   edges    notebook to page and page to tag: ink at 14%, 1 world unit;
 *            page links: accent at 12%, 1.4 units, breathing like the app's
 *            shimmer, with an open arrowhead (8 units, 0.45 rad, 42%)
 *   labels   11 dp on screen (the floor), under the star; notebooks and tags at
 *            85%, pages at 49% (zoom level of detail); a page name is cut at 18
 *            characters plus "…", a locked one is dots; labels that would
 *            overlap are dropped, notebooks first, as the app does
 * Positions come from a force layout composed for this canvas (books spread
 * around the middle, tags among their pages) and are fixed, so the picture is
 * the same on every visit.
 */

const W = 960;
const H = 600;
const DP_PER_WORLD = 0.6;
const STAR_SCALE = 1.86;
const PINCH = 0.18;
const TAG_COLOR = "#d6b57a";
const LABEL_SIZE = 11;

type NodeType = "book" | "page" | "tag";

/** Node centres in dp, keyed by notebook id, page id and `tag:` + tag. */
const POSITIONS: Record<string, readonly [number, number]> = {
  kyoto: [538, 282], sea: [381, 490], morning: [665, 340], reading: [215, 287],
  letters: [663, 232], october: [802, 225], projects: [465, 107], stories: [390, 319],
  dreams: [574, 493], sunsets: [572, 137], recipes: [815, 432],
  unforgettable: [842, 304], looking: [371, 236], patagonia: [340, 402],
  walking: [531, 330], temple: [583, 238], firstday: [512, 239], sea1: [441, 470],
  unsaid: [473, 451], alarm: [592, 299], skylight: [601, 353], tuesday: [729, 352],
  week: [542, 383], novels: [214, 352], poems: [155, 302], quotes: [275, 301],
  dear2030: [684, 298], birthday: [695, 191], promises: [611, 269],
  meteors: [742, 237], cold: [778, 185], garden: [493, 148], zine: [424, 151],
  ceramics: [424, 119], lighthouse: [339, 331], map: [435, 331], library: [512, 506],
  flying: [588, 424], ocean: [519, 453], stairs: [639, 454], harbor: [535, 178],
  rooftop: [651, 152], desert: [580, 208], soup: [754, 444], bread: [774, 391],
  concert: [844, 264], letter: [776, 317], light: [308, 248], strangers: [336, 278],
  windows: [432, 248], fitzroy: [391, 361], wind: [383, 452], glacier: [422, 422],
  "tag:gratitud": [722, 278], "tag:viajes": [493, 367], "tag:fotografía": [466, 213],
  "tag:familia": [665, 414], "tag:ideas": [454, 286], "tag:naturaleza": [486, 323],
  "tag:sueños": [490, 416], "tag:libros": [205, 236],
};

const RADIUS: Record<NodeType, number> = { book: 14, page: 5, tag: 8 };
const LABEL_ALPHA: Record<NodeType, number> = { book: 0.85, page: 0.49, tag: 0.85 };

type GraphNode = {
  id: string;
  type: NodeType;
  label: string;
  color: string;
  x: number;
  y: number;
  /** Tip of the star, in dp. */
  tip: number;
};

type GraphEdge = { from: GraphNode; to: GraphNode; link: boolean };

function pageLabel(title: string, locked: boolean): string {
  if (locked) return "•".repeat(Math.min(9, Math.max(3, title.length)));
  return title.length > 18 ? `${title.slice(0, 18)}…` : title;
}

function buildGraph() {
  const nodes: GraphNode[] = [];
  const byId = new Map<string, GraphNode>();
  const add = (id: string, type: NodeType, label: string, color: string) => {
    const [x, y] = POSITIONS[id];
    const node = { id, type, label, color, x, y, tip: RADIUS[type] * STAR_SCALE * DP_PER_WORLD };
    nodes.push(node);
    byId.set(id, node);
  };
  for (const book of DEMO_NOTEBOOKS) add(book.id, "book", book.title, book.hue);
  for (const page of DEMO_PAGES) {
    add(page.id, "page", pageLabel(page.title, "locked" in page && page.locked === true), page.notebook.hue);
  }
  for (const tag of Object.keys(DEMO_TAGS)) add(`tag:${tag}`, "tag", `#${tag}`, TAG_COLOR);

  const edges: GraphEdge[] = [];
  for (const page of DEMO_PAGES) {
    const node = byId.get(page.id)!;
    edges.push({ from: byId.get(page.notebook.id)!, to: node, link: false });
    for (const tag of page.tags) edges.push({ from: node, to: byId.get(`tag:${tag}`)!, link: false });
    for (const target of demoLinksFrom(page.id)) {
      edges.push({ from: node, to: byId.get(target.id)!, link: true });
    }
  }
  return { nodes, edges };
}

/** Baseline of a node's name: under the star, lowered for the 11 dp floor. */
function labelBaseline(node: GraphNode): number {
  const wanted = { book: 14, page: 10, tag: 11 }[node.type];
  const floor = LABEL_SIZE / DP_PER_WORLD;
  const world = node.tip / DP_PER_WORLD + 12 + (Math.max(wanted, floor) - wanted) * 0.82;
  return node.y + world * DP_PER_WORLD;
}

/** The app's collision pass: notebooks first, then bigger stars; overlaps drop. */
function visibleLabels(nodes: GraphNode[]): Set<GraphNode> {
  const rank = (node: GraphNode) => (node.type === "book" ? 0 : 1);
  const order = [...nodes].sort(
    (a, b) => rank(a) - rank(b) || RADIUS[b.type] - RADIUS[a.type] || nodes.indexOf(a) - nodes.indexOf(b),
  );
  const pad = 3.5 * DP_PER_WORLD;
  const placed: [number, number, number, number][] = [];
  const kept = new Set<GraphNode>();
  for (const node of order) {
    // Inter's average advance is close to 0.56 em for these names.
    const half = (node.label.length * LABEL_SIZE * 0.56) / 2 + pad;
    const y = labelBaseline(node);
    const box: [number, number, number, number] = [
      node.x - half,
      y - LABEL_SIZE * 0.82 - pad,
      node.x + half,
      y + LABEL_SIZE * 0.24 + pad,
    ];
    if (placed.some((p) => box[0] < p[2] && p[0] < box[2] && box[1] < p[3] && p[1] < box[3])) continue;
    placed.push(box);
    kept.add(node);
  }
  return kept;
}

const GRAPH = buildGraph();
const LABELLED = visibleLabels(GRAPH.nodes);

function sparkle(x: number, y: number, tip: number): string {
  const p = tip * PINCH;
  const r = (value: number) => Math.round(value * 100) / 100;
  return (
    `M${r(x)} ${r(y - tip)}Q${r(x + p)} ${r(y - p)} ${r(x + tip)} ${r(y)}` +
    `Q${r(x + p)} ${r(y + p)} ${r(x)} ${r(y + tip)}Q${r(x - p)} ${r(y + p)} ${r(x - tip)} ${r(y)}` +
    `Q${r(x - p)} ${r(y - p)} ${r(x)} ${r(y - tip)}Z`
  );
}

/** Open arrowhead at the target's rim, as the app draws a page link. */
function arrowhead(edge: GraphEdge): string {
  const { from, to } = edge;
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const reach = to.tip + 3 * DP_PER_WORLD;
  const length = 8 * DP_PER_WORLD;
  const tipX = to.x - Math.cos(angle) * reach;
  const tipY = to.y - Math.sin(angle) * reach;
  const wing = (side: number) =>
    `${(tipX - Math.cos(angle + side * 0.45) * length).toFixed(2)} ${(tipY - Math.sin(angle + side * 0.45) * length).toFixed(2)}`;
  return `M${wing(-1)}L${tipX.toFixed(2)} ${tipY.toFixed(2)}L${wing(1)}`;
}

function Graph() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const auraId = (color: string) => `aura-${uid}-${color.slice(1)}`;
  const colors = [...new Set(GRAPH.nodes.map((node) => node.color))];

  return (
    <svg className="absolute inset-0 size-full" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <defs>
        {colors.map((color) => (
          <radialGradient key={color} id={auraId(color)}>
            <stop offset="0" stopColor={color} stopOpacity="0.6" />
            <stop offset="0.2" stopColor={color} stopOpacity="0.45" />
            <stop offset="0.5" stopColor={color} stopOpacity="0.2" />
            <stop offset="0.78" stopColor={color} stopOpacity="0.045" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>

      <g stroke="currentColor" strokeWidth={DP_PER_WORLD} className="text-mockup-ink" strokeOpacity="0.14">
        {GRAPH.edges
          .filter((edge) => !edge.link)
          .map((edge) => (
            <line key={`${edge.from.id}-${edge.to.id}`} x1={edge.from.x} y1={edge.from.y} x2={edge.to.x} y2={edge.to.y} />
          ))}
      </g>

      {/* Page links: resting at 12%, with the shimmer's light passing over. */}
      <g className="text-star" stroke="currentColor" fill="none">
        {GRAPH.edges
          .filter((edge) => edge.link)
          .map((edge, index) => (
            <g key={`${edge.from.id}-${edge.to.id}`}>
              <line
                x1={edge.from.x}
                y1={edge.from.y}
                x2={edge.to.x}
                y2={edge.to.y}
                strokeWidth={1.4 * DP_PER_WORLD}
                strokeOpacity="0.12"
              />
              <line
                data-graph-shimmer=""
                style={{ "--shimmer-delay": `${(index * 1370) % 9000}ms` } as CSSProperties}
                x1={edge.from.x}
                y1={edge.from.y}
                x2={edge.to.x}
                y2={edge.to.y}
                strokeWidth={1.4 * DP_PER_WORLD}
                strokeOpacity="0.5"
              />
              <path d={arrowhead(edge)} strokeWidth={1.2 * DP_PER_WORLD} strokeOpacity="0.42" />
            </g>
          ))}
      </g>

      {GRAPH.nodes.map((node) =>
        node.type === "page" ? null : (
          <circle
            key={`aura-${node.id}`}
            cx={node.x}
            cy={node.y}
            r={node.tip * (node.type === "book" ? 1.9 : 1.55)}
            fill={`url(#${auraId(node.color)})`}
            opacity={node.type === "book" ? 1 : 0.65}
          />
        ),
      )}
      {GRAPH.nodes.map((node) => (
        <path
          key={node.id}
          d={sparkle(node.x, node.y, node.tip)}
          fill={node.color}
          stroke={node.color}
          strokeWidth={1.2 * DP_PER_WORLD}
        />
      ))}

      <g className="fill-mockup-ink font-sans" fontSize={LABEL_SIZE} textAnchor="middle">
        {GRAPH.nodes
          .filter((node) => LABELLED.has(node))
          .map((node) => (
            <text key={`label-${node.id}`} x={node.x} y={labelBaseline(node).toFixed(1)} fillOpacity={LABEL_ALPHA[node.type]}>
              {node.label}
            </text>
          ))}
      </g>
    </svg>
  );
}

/** Outlined Material icons of the graph's chrome, exact (material-icons-extended 1.7.8). */
const ICON = {
  search:
    "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3S3 5.91 3 9.5S5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27 .28v.79l5 4.99L20.49 19l-4.99-5zM9.5 14C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14z",
  tag: "M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55 .22 1.05 .59 1.42l9 9c.36 .36 .86 .58 1.41 .58s1.05-.22 1.41-.59l7-7c.37-.36 .59-.86 .59-1.41s-.23-1.06-.59-1.42zM13 20.01L4 11V4h7v-.01l9 9l-7 7.02zM6.5 6.5m-1.5 0a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1-3 0",
  workspaces:
    "M6 15c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2S4.9 15 6 15M6 13c-2.2 0-4 1.8-4 4s1.8 4 4 4s4-1.8 4-4S8.2 13 6 13zM12 5c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2S10.9 5 12 5M12 3C9.8 3 8 4.8 8 7s1.8 4 4 4s4-1.8 4-4S14.2 3 12 3zM18 15c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2S16.9 15 18 15M18 13c-2.2 0-4 1.8-4 4s1.8 4 4 4s4-1.8 4-4S20.2 13 18 13z",
  center:
    "M17 12c0-2.76-2.24-5-5-5s-5 2.24-5 5s2.24 5 5 5s5-2.24 5-5zM12 15c-1.65 0-3-1.35-3-3s1.35-3 3-3s3 1.35 3 3s-1.35 3-3 3zM5 15L3 15v4c0 1.1 .9 2 2 2h4v-2L5 19v-4zM5 5h4L9 3L5 3c-1.1 0-2 .9-2 2v4h2L5 5zM19 3h-4v2h4v4h2L21 5c0-1.1-.9-2-2-2zM19 19h-4v2h4c1.1 0 2-.9 2-2v-4h-2v4z",
  filter: "M10 18h4v-2h-4v2zM3 6v2h18L21 6L3 6zM6 13h12v-2L6 11v2z",
};

function ToolButton({ d, selected = false }: { d: string; selected?: boolean }) {
  return (
    <span
      className={
        selected
          ? "flex size-[36px] items-center justify-center rounded-[11px] border-[0.5px] border-star-soft bg-star-ghost text-star"
          : "flex size-[36px] items-center justify-center rounded-full border-[0.5px] border-mockup-ink/12 bg-cosmos-dust/85 text-mockup-ink/70"
      }
    >
      <AppIcon d={d} size={18} />
    </span>
  );
}

function StatCell({ value, label }: { value: number; label: string }) {
  return (
    <span className="flex flex-col items-center">
      <span className="font-serif text-[20px] leading-[23px] text-mockup-ink">{value}</span>
      <span className="mt-[3px] font-pixel text-[10px] leading-[11px] tracking-[0.16em] text-mockup-ink/38">
        {label}
      </span>
    </span>
  );
}

/** The app's six cluster hues, swept around the notebook and page swatches. */
const CLUSTER_SWEEP = "conic-gradient(#86a6c6, #86c69d, #cfb37d, #b5a5ca, #c686a6, #6daeba, #86a6c6)";

/** A legend star of `size` dp, filled with `fill` (a colour or a gradient). */
function LegendStar({ size, fill, aura }: { size: number; fill: string; aura?: string }) {
  const tip = size / 2;
  return (
    <span className="relative" style={{ width: size, height: size }}>
      {aura ? (
        <span
          className="absolute rounded-full"
          style={{
            inset: -tip * 0.9,
            background: `radial-gradient(closest-side, ${aura}, transparent)`,
          }}
        />
      ) : null}
      <span
        className="absolute inset-0"
        style={{ background: fill, clipPath: `path("${sparkle(tip, tip, tip)}")` }}
      />
    </span>
  );
}

function Legend() {
  return (
    <div className="absolute bottom-[30px] left-1/2 flex -translate-x-1/2 items-center gap-[24px] rounded-[24px] border-[0.5px] border-mockup-ink/12 bg-cosmos-void/70 px-[22px] py-[10px] text-[12px] leading-[16px] whitespace-nowrap text-mockup-ink-soft">
      <span className="flex items-center gap-[8px]">
        <LegendStar
          size={20.5}
          fill={CLUSTER_SWEEP}
          aura="color-mix(in srgb, var(--color-mockup-ink) 30%, transparent)"
        />
        Cuaderno
      </span>
      <span className="flex items-center gap-[8px]">
        <LegendStar size={13} fill={CLUSTER_SWEEP} />
        Página
      </span>
      <span className="flex items-center gap-[8px]">
        <LegendStar size={16.7} fill={TAG_COLOR} aura="rgb(214 181 122 / 0.3)" />
        #etiqueta
      </span>
      <span className="flex items-center gap-[8px]">
        <span className="h-[2px] w-[16px] bg-star/60" />
        Backlink
      </span>
      <span className="flex items-center gap-[8px]">
        <span className="h-0 w-[16px] border-t-2 border-dotted border-tag-dream" />
        Enlaces en común
      </span>
    </div>
  );
}

export default function ConstellationMockup({ active }: { active: boolean }) {
  return (
    <div
      data-graph-active={active ? "" : undefined}
      className="absolute inset-0 overflow-hidden bg-cosmos-void font-sans text-mockup-ink"
    >
      <MockupStarfield active={active} className="absolute inset-0 size-full" />

      <ScaledCanvas width={W} height={H}>
        <Graph />

        <header className="absolute top-[40px] left-[72px] leading-[normal]">
          <p className="font-pixel text-[12px] leading-[14px] tracking-[3px] whitespace-pre text-star">
            {"NODOS  ·  VÍNCULOS"}
          </p>
          <h1 className="mt-[14px] font-serif text-[38px] leading-[44px] font-light tracking-[-0.4px] text-mockup-ink">
            Tu <span className="text-star italic">constelación</span>
          </h1>
          <p className="mt-[6px] font-serif text-[14px] leading-[20px] text-mockup-ink/70 italic">
            Así se ve una mente conectada.
          </p>
          <div className="mt-[18px] flex items-center gap-[16px]">
            <StatCell value={DEMO_ACCOUNT.notebooks} label="CUADERNOS" />
            <span className="h-[24px] w-[0.5px] bg-mockup-ink/18" />
            <StatCell value={DEMO_ACCOUNT.pages} label="PÁGINAS" />
            <span className="h-[24px] w-[0.5px] bg-mockup-ink/18" />
            <StatCell value={DEMO_ACCOUNT.tags} label="ETIQUETAS" />
          </div>
        </header>

        <div className="absolute top-[40px] right-[24px] flex flex-col items-end gap-[8px] leading-[normal]">
          <div className="flex h-[36px] w-[300px] items-center gap-[10px] rounded-full border-[0.5px] border-mockup-ink/14 bg-cosmos-dust/85 px-[14px]">
            <AppIcon d={ICON.search} size={14} className="text-mockup-ink/85" />
            <span className="text-[13px] text-mockup-ink-ghost">Buscar nodo, página o etiqueta…</span>
          </div>
          <div className="flex gap-[6px]">
            <ToolButton d={ICON.tag} selected />
            <ToolButton d={ICON.workspaces} />
            <ToolButton d={ICON.center} />
            <ToolButton d={ICON.filter} />
          </div>
        </div>

        <Legend />
      </ScaledCanvas>
    </div>
  );
}
