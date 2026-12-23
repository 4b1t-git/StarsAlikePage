import { useId, type CSSProperties, type ReactNode } from "react";
import { AppIcon } from "@/components/ui/DeviceFrame";
import { DEMO_NOTEBOOKS, DEMO_PAGES, DEMO_TAGS, demoLinksFrom } from "@/lib/demoContent";

/**
 * The demo account's constellation as the app draws it (GraphViewScreen.kt),
 * shared by the tablet render (ConstellationMockup) and the phone render
 * (PhoneConstellation). A layout is a set of node centres in dp plus a camera:
 * how many dp one world unit takes on that screen, and the label size.
 *
 *   star     sparklePath, tip = radius × 1.86 × camera, pinch = tip × 0.18;
 *            notebook radius 14, page 5, tag 8 (a camera may set its own tips,
 *            measured on a capture); fill and 1.2 ring in its hue
 *   aura     radial light (0 .60, .2 .45, .5 .20, .78 .045, 1 0) of radius
 *            tip × 1.9 for notebooks, tip × 1.55 at 65% for tags, none for pages
 *   colour   notebooks and their pages take the notebook's hue; tags TagIdea
 *   edges    notebook to page and page to tag: ink at 14%, 1 world unit;
 *            page links: accent at 12%, 1.4 units, breathing like the app's
 *            shimmer, with an open arrowhead (8 units, 0.45 rad, 42%)
 *   labels   `labelSize` dp on screen (the floor), under the star; notebooks
 *            and tags at 85%, pages at 49%; a page name is cut at 18
 *            characters plus "…", a locked one is dots; labels that would
 *            overlap are dropped, notebooks first, as the app does
 */

export type NodeType = "book" | "page" | "tag";

export type GraphCamera = {
  /** dp on screen per world unit. */
  dpPerWorld: number;
  /** Label size in dp, the app's floor. */
  labelSize: number;
  /** Star tips in dp, when a capture shows other sizes than the formula. */
  tips?: Record<NodeType, number>;
  /** Average advance of a label character, in em, for the collision pass. */
  labelAdvance?: number;
  /**
   * A close up: page names are written whole and the lines are stronger, as
   * the app draws them once you zoom in.
   */
  near?: boolean;
};

export type GraphNode = {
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

export type Graph = {
  nodes: GraphNode[];
  edges: GraphEdge[];
  labelled: Set<GraphNode>;
  camera: GraphCamera;
};

/** Node centres in dp, keyed by notebook id, page id and `tag:` + tag. */
export type GraphPositions = Record<string, readonly [number, number]>;

const STAR_SCALE = 1.86;
const PINCH = 0.18;
export const TAG_COLOR = "#d6b57a";

const RADIUS: Record<NodeType, number> = { book: 14, page: 5, tag: 8 };
const LABEL_ALPHA: Record<NodeType, number> = { book: 0.85, page: 0.49, tag: 0.85 };

function pageLabel(title: string, locked: boolean, whole = false): string {
  if (locked) return "•".repeat(Math.min(9, Math.max(3, title.length)));
  if (whole) return title;
  return title.length > 18 ? `${title.slice(0, 18)}…` : title;
}

/** Baseline of a node's name: under the star, lowered for the label floor. */
function labelBaseline(node: GraphNode, camera: GraphCamera): number {
  const wanted = { book: 14, page: 10, tag: 11 }[node.type];
  const floor = camera.labelSize / camera.dpPerWorld;
  const world = node.tip / camera.dpPerWorld + 12 + (Math.max(wanted, floor) - wanted) * 0.82;
  return node.y + world * camera.dpPerWorld;
}

/** The app's collision pass: notebooks first, then bigger stars; overlaps drop. */
function visibleLabels(nodes: GraphNode[], camera: GraphCamera): Set<GraphNode> {
  const rank = (node: GraphNode) => (node.type === "book" ? 0 : 1);
  const order = [...nodes].sort(
    (a, b) => rank(a) - rank(b) || RADIUS[b.type] - RADIUS[a.type] || nodes.indexOf(a) - nodes.indexOf(b),
  );
  const size = camera.labelSize;
  const pad = 3.5 * camera.dpPerWorld;
  const placed: [number, number, number, number][] = [];
  const kept = new Set<GraphNode>();
  for (const node of order) {
    // Inter's average advance is close to 0.56 em for these names; a camera
    // measured on a capture may give its own.
    const half = (node.label.length * size * (camera.labelAdvance ?? 0.56)) / 2 + pad;
    const y = labelBaseline(node, camera);
    const box: [number, number, number, number] = [
      node.x - half,
      y - size * 0.82 - pad,
      node.x + half,
      y + size * 0.24 + pad,
    ];
    if (placed.some((p) => box[0] < p[2] && p[0] < box[2] && box[1] < p[3] && p[1] < box[3])) continue;
    // In the whole sky a page's name also gives way to any star it would be
    // written over, so the names that remain read cleanly.
    if (
      !camera.near &&
      node.type === "page" &&
      nodes.some((other) => {
        const reach = other.tip * 0.7;
        return (
          other !== node &&
          box[0] < other.x + reach &&
          other.x - reach < box[2] &&
          box[1] < other.y + reach &&
          other.y - reach < box[3]
        );
      })
    ) {
      continue;
    }
    placed.push(box);
    kept.add(node);
  }
  return kept;
}

/**
 * Builds the account's graph on one screen layout. Call once per layout. A
 * layout may place only part of the account (a close up of a few notebooks):
 * whatever has no position is left out, with the edges that touch it.
 */
export function buildGraph(positions: GraphPositions, camera: GraphCamera): Graph {
  const nodes: GraphNode[] = [];
  const byId = new Map<string, GraphNode>();
  const add = (id: string, type: NodeType, label: string, color: string) => {
    if (!(id in positions)) return;
    const [x, y] = positions[id];
    const tip = camera.tips?.[type] ?? RADIUS[type] * STAR_SCALE * camera.dpPerWorld;
    const node = { id, type, label, color, x, y, tip };
    nodes.push(node);
    byId.set(id, node);
  };
  for (const book of DEMO_NOTEBOOKS) add(book.id, "book", book.title, book.hue);
  for (const page of DEMO_PAGES) {
    add(page.id, "page", pageLabel(page.title, "locked" in page && page.locked === true, camera.near), page.notebook.hue);
  }
  for (const tag of Object.keys(DEMO_TAGS)) add(`tag:${tag}`, "tag", `#${tag}`, TAG_COLOR);

  const edges: GraphEdge[] = [];
  const connect = (from: string, to: string, link: boolean) => {
    const a = byId.get(from);
    const b = byId.get(to);
    if (a && b) edges.push({ from: a, to: b, link });
  };
  for (const page of DEMO_PAGES) {
    connect(page.notebook.id, page.id, false);
    for (const tag of page.tags) connect(page.id, `tag:${tag}`, false);
    for (const target of demoLinksFrom(page.id)) connect(page.id, target.id, true);
  }
  return { nodes, edges, labelled: visibleLabels(nodes, camera), camera };
}

/** The four point star the app draws for a node, as SVG path data. */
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
function arrowhead(edge: GraphEdge, dpPerWorld: number): string {
  const { from, to } = edge;
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const reach = to.tip + 3 * dpPerWorld;
  const length = 8 * dpPerWorld;
  const tipX = to.x - Math.cos(angle) * reach;
  const tipY = to.y - Math.sin(angle) * reach;
  const wing = (side: number) =>
    `${(tipX - Math.cos(angle + side * 0.45) * length).toFixed(2)} ${(tipY - Math.sin(angle + side * 0.45) * length).toFixed(2)}`;
  return `M${wing(-1)}L${tipX.toFixed(2)} ${tipY.toFixed(2)}L${wing(1)}`;
}

/**
 * When each part of the sky arrives while it is being built (`build`), in ms:
 * the notebooks one after another, each one's pages around it a moment later,
 * then the tags, and last the links between pages. A line leaves with the
 * later of its two ends, so nothing is tied to a star that is not there yet.
 */
function buildDelays(graph: Graph) {
  const node = new Map<GraphNode, number>();
  const books = graph.nodes.filter((n) => n.type === "book");
  const tags = graph.nodes.filter((n) => n.type === "tag");
  // The whole build takes about the same time whatever the size of the sky.
  const bookStep = Math.min(130, 1300 / Math.max(1, books.length));
  books.forEach((book, index) => node.set(book, index * bookStep));
  const pagesOf = new Map<GraphNode, number>();
  for (const edge of graph.edges) {
    if (edge.link || edge.from.type !== "book") continue;
    const nth = pagesOf.get(edge.from) ?? 0;
    pagesOf.set(edge.from, nth + 1);
    node.set(edge.to, (node.get(edge.from) ?? 0) + 380 + nth * 110);
  }
  const pagesDone = Math.max(0, ...node.values());
  tags.forEach((tag, index) => node.set(tag, pagesDone + 200 + index * Math.min(90, 600 / Math.max(1, tags.length))));
  const nodesDone = Math.max(0, ...node.values()) + 500;
  const links = graph.edges.filter((edge) => edge.link);
  const linkStep = Math.min(140, 1600 / Math.max(1, links.length));
  const link = new Map<GraphEdge, number>(links.map((edge, index) => [edge, nodesDone + index * linkStep]));
  return { node, link, done: nodesDone + links.length * linkStep + 900 };
}

/**
 * The graph as one SVG over a `width` × `height` dp canvas. Under an ancestor
 * with `data-graph-active` it is alive (globals.css): the page links shimmer
 * and the stars breathe.
 *
 * `build` draws the sky in, every time the ancestor becomes active: notebooks,
 * their pages, the tags and then the links, each line drawn from one star to
 * the other. `bornId` with `bornStage` tells the story of one page instead:
 * 0 it is not in the sky yet, 1 its star lights up, 2 its name shows and the
 * lines to its notebook and its tags are drawn, 3 the links to the pages it
 * mentions (and from the ones that mention it) are drawn. Still (no ancestor,
 * reduced motion, no stage) it shows the whole graph.
 */
export function GraphSvg({
  graph,
  width,
  height,
  bornId,
  bornStage,
  build = false,
}: {
  graph: Graph;
  width: number;
  height: number;
  bornId?: string;
  bornStage?: number;
  build?: boolean;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const auraId = (color: string) => `aura-${uid}-${color.slice(1)}`;
  const colors = [...new Set(graph.nodes.map((node) => node.color))];
  const { dpPerWorld, labelSize, near } = graph.camera;
  const touchesBorn = (edge: GraphEdge) => edge.from.id === bornId || edge.to.id === bornId;
  const origin = (node: GraphNode): CSSProperties => ({ transformOrigin: `${node.x}px ${node.y}px` });
  const delays = build ? buildDelays(graph) : null;
  const beat = (node: GraphNode) => `${Math.round((node.x * 37 + node.y * 11) % 6000)}ms`;

  /** Wraps a node's drawing so it can arrive with the build, on the node's own beat. */
  const arriving = (node: GraphNode, key: string, child: ReactNode) =>
    delays ? (
      <g
        key={key}
        data-graph-build="node"
        style={{ ...origin(node), "--build-delay": `${Math.round(delays.node.get(node) ?? 0)}ms` } as CSSProperties}
      >
        {child}
      </g>
    ) : (
      child
    );

  return (
    <svg
      className="absolute inset-0 size-full"
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      data-born-stage={bornId ? bornStage : undefined}
    >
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

      <g stroke="currentColor" strokeWidth={dpPerWorld} className="text-mockup-ink" strokeOpacity={near ? 0.3 : 0.14}>
        {graph.edges
          .filter((edge) => !edge.link)
          .map((edge, index) => {
            // A line to the arriving star is drawn out from that star.
            const born = touchesBorn(edge);
            const [a, b] = born && edge.to.id === bornId ? [edge.to, edge.from] : [edge.from, edge.to];
            const delay = delays
              ? Math.max(delays.node.get(edge.from) ?? 0, delays.node.get(edge.to) ?? 0) - 120
              : (index % 3) * 220;
            return (
              <line
                key={`${edge.from.id}-${edge.to.id}`}
                data-graph-born={born ? "line" : undefined}
                data-graph-build={delays ? "line" : undefined}
                pathLength={born || delays ? 1 : undefined}
                style={
                  born || delays
                    ? ({ "--born-delay": `${delay}ms`, "--build-delay": `${Math.round(delay)}ms` } as CSSProperties)
                    : undefined
                }
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
              />
            );
          })}
      </g>

      {/* Page links: resting at 12%, with the shimmer's light passing over. */}
      <g className="text-star" stroke="currentColor" fill="none">
        {graph.edges
          .filter((edge) => edge.link)
          .map((edge, index) => {
            const born = touchesBorn(edge);
            const delay = delays ? Math.round(delays.link.get(edge) ?? 0) : index * 260;
            const drawn = born || delays !== null;
            return (
              <g
                key={`${edge.from.id}-${edge.to.id}`}
                data-graph-born={born ? "link" : undefined}
                data-graph-build={delays ? "link" : undefined}
                style={drawn ? ({ "--born-delay": `${delay}ms`, "--build-delay": `${delay}ms` } as CSSProperties) : undefined}
              >
                <line
                  data-graph-link="line"
                  pathLength={drawn ? 1 : undefined}
                  x1={edge.from.x}
                  y1={edge.from.y}
                  x2={edge.to.x}
                  y2={edge.to.y}
                  strokeWidth={1.4 * dpPerWorld}
                  strokeOpacity={near ? 0.45 : 0.12}
                />
                <line
                  data-graph-shimmer=""
                  style={
                    {
                      // While the sky is being built the light waits for the lines.
                      "--shimmer-delay": `${((index * 1370) % 9000) + (delays ? delays.done : 0)}ms`,
                    } as CSSProperties
                  }
                  x1={edge.from.x}
                  y1={edge.from.y}
                  x2={edge.to.x}
                  y2={edge.to.y}
                  strokeWidth={1.4 * dpPerWorld}
                  strokeOpacity="0.5"
                />
                <path
                  data-graph-link="arrow"
                  d={arrowhead(edge, dpPerWorld)}
                  strokeWidth={1.2 * dpPerWorld}
                  strokeOpacity="0.42"
                />
              </g>
            );
          })}
      </g>

      {graph.nodes.map((node) =>
        node.type === "page"
          ? null
          : arriving(
              node,
              `aura-${node.id}`,
              <circle
                key={`aura-${node.id}`}
                data-graph-star="aura"
                style={{ ...origin(node), "--star-delay": beat(node) } as CSSProperties}
                cx={node.x}
                cy={node.y}
                r={node.tip * (node.type === "book" ? 1.9 : 1.55)}
                fill={`url(#${auraId(node.color)})`}
                opacity={node.type === "book" ? 1 : 0.65}
              />,
            ),
      )}
      {graph.nodes.map((node) =>
        arriving(
          node,
          node.id,
          <path
            key={node.id}
            data-graph-born={node.id === bornId ? "star" : undefined}
            data-graph-star={node.id === bornId ? undefined : node.type === "page" ? "page" : "star"}
            style={{ ...origin(node), "--star-delay": beat(node) } as CSSProperties}
            d={sparkle(node.x, node.y, node.tip)}
            fill={node.color}
            stroke={node.color}
            strokeWidth={1.2 * dpPerWorld}
          />,
        ),
      )}

      <g className="fill-mockup-ink font-sans" fontSize={labelSize} textAnchor="middle">
        {graph.nodes
          .filter((node) => graph.labelled.has(node))
          .map((node) =>
            arriving(
              node,
              `label-${node.id}`,
              <text
                key={`label-${node.id}`}
                data-graph-born={node.id === bornId ? "label" : undefined}
                x={node.x}
                y={labelBaseline(node, graph.camera).toFixed(1)}
                fillOpacity={near && node.type === "page" ? 0.72 : LABEL_ALPHA[node.type]}
              >
                {node.label}
              </text>,
            ),
          )}
      </g>
    </svg>
  );
}

/** Outlined Material icons of the graph's chrome, exact (material-icons-extended 1.7.8). */
export const GRAPH_ICON = {
  search:
    "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3S3 5.91 3 9.5S5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27 .28v.79l5 4.99L20.49 19l-4.99-5zM9.5 14C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14z",
  tag: "M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55 .22 1.05 .59 1.42l9 9c.36 .36 .86 .58 1.41 .58s1.05-.22 1.41-.59l7-7c.37-.36 .59-.86 .59-1.41s-.23-1.06-.59-1.42zM13 20.01L4 11V4h7v-.01l9 9l-7 7.02zM6.5 6.5m-1.5 0a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1-3 0",
  workspaces:
    "M6 15c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2S4.9 15 6 15M6 13c-2.2 0-4 1.8-4 4s1.8 4 4 4s4-1.8 4-4S8.2 13 6 13zM12 5c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2S10.9 5 12 5M12 3C9.8 3 8 4.8 8 7s1.8 4 4 4s4-1.8 4-4S14.2 3 12 3zM18 15c1.1 0 2 .9 2 2s-.9 2-2 2s-2-.9-2-2S16.9 15 18 15M18 13c-2.2 0-4 1.8-4 4s1.8 4 4 4s4-1.8 4-4S20.2 13 18 13z",
  center:
    "M17 12c0-2.76-2.24-5-5-5s-5 2.24-5 5s2.24 5 5 5s5-2.24 5-5zM12 15c-1.65 0-3-1.35-3-3s1.35-3 3-3s3 1.35 3 3s-1.35 3-3 3zM5 15L3 15v4c0 1.1 .9 2 2 2h4v-2L5 19v-4zM5 5h4L9 3L5 3c-1.1 0-2 .9-2 2v4h2L5 5zM19 3h-4v2h4v4h2L21 5c0-1.1-.9-2-2-2zM19 19h-4v2h4c1.1 0 2-.9 2-2v-4h-2v4z",
  filter: "M10 18h4v-2h-4v2zM3 6v2h18L21 6L3 6zM6 13h12v-2L6 11v2z",
};

export function ToolButton({ d, selected = false }: { d: string; selected?: boolean }) {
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

export function StatCell({ value, label }: { value: number; label: string }) {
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
export const CLUSTER_SWEEP = "conic-gradient(#86a6c6, #86c69d, #cfb37d, #b5a5ca, #c686a6, #6daeba, #86a6c6)";

/** A legend star of `size` dp, filled with `fill` (a colour or a gradient). */
export function LegendStar({ size, fill, aura }: { size: number; fill: string; aura?: string }) {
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
