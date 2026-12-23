"use client";

import { useRef } from "react";
import MockupStarfield from "./MockupStarfield";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { AppIcon } from "@/components/ui/DeviceFrame";
import { DEMO_ACCOUNT } from "@/lib/demoContent";
import StorySheet from "@/components/mockups/StorySheet";
import { useConstellationStory } from "@/components/mockups/constellationStory";
import {
  CLUSTER_SWEEP,
  GRAPH_ICON as ICON,
  GraphSvg,
  LegendStar,
  StatCell,
  TAG_COLOR,
  ToolButton,
  buildGraph,
  type GraphPositions,
} from "@/components/mockups/constellationGraph";

/**
 * The app's `Tu constelación` screen on a tablet (GraphViewScreen.kt), drawn on
 * a 960 × 600 dp canvas: header, search, the four tools, the legend and the
 * demo account's graph, over the twinkling sky. Used by the Benefits
 * constellation row and the personalization showcase, inside a TabletFrame
 * with `aspect="1280 / 800"` or `"960 / 600"` (same shape). The rail is not
 * part of it: put `<NavRail activeIndex={2} />` on top. Accent and theme come
 * from the enclosing scope (the labels and plain links use the theme ink).
 *
 * The graph follows the app's drawing code (constellationGraph.tsx) at a
 * camera of 0.6 dp per world unit (density 2, zoom 1.2).
 * Positions come from a force layout composed for this canvas (books spread
 * around the middle, tags among their pages) and are fixed, so the picture is
 * the same on every visit.
 */

const W = 960;
const H = 600;
/** The screen of a large tablet; the graph keeps its 960 × 600 drawing, enlarged. */
const WIDE_W = 1280;
const WIDE_H = 800;

/**
 * Node centres in dp, keyed by notebook id, page id and `tag:` + tag. The sky
 * is laid out to be read: notebooks on three staggered rows, each with its
 * pages fanned above it, and the tags in the gaps between the rows, next to
 * the notebooks they touch.
 */
const POSITIONS: GraphPositions = {
  kyoto: [460.3, 298.9], sea: [776.4, 285.4], morning: [366.2, 467.6], reading: [864.2, 457],
  letters: [284.8, 294.5], october: [365.1, 123.8], projects: [702.8, 466.1], stories: [540.9, 463.8],
  dreams: [857, 135.1], sunsets: [538, 128.7], recipes: [208.7, 460], unforgettable: [127.1, 296.5],
  looking: [612.7, 292], patagonia: [702.5, 122.1],
  "tag:gratitud": [331.7, 209.4], "tag:viajes": [493.2, 209.5], "tag:fotografía": [418.9, 371.2], "tag:familia": [246.8, 368.2],
  "tag:ideas": [579.5, 373.2], "tag:naturaleza": [666, 208.7], "tag:sueños": [825.8, 209.4], "tag:libros": [745.6, 366.3],
  walking: [413.5, 269.5], temple: [454.5, 242.1], firstday: [500.6, 260.1], sea1: [800.5, 232.7],
  unsaid: [750, 234.4], alarm: [394.1, 418.1], skylight: [420.3, 459.4], tuesday: [312.7, 452.9],
  week: [345.1, 417.1], novels: [873.1, 399.8], poems: [915.4, 428.4], quotes: [824.7, 414.8],
  dear2030: [288.8, 237.1], birthday: [239.2, 253.4], promises: [333.7, 261.6], meteors: [387.6, 66.8],
  cold: [334.2, 71.1], garden: [750.2, 431.9], zine: [658.9, 429.1], ceramics: [705, 408],
  lighthouse: [566.4, 410.7], map: [516.7, 414.8], library: [880.3, 79.3], flying: [798, 126.1],
  ocean: [829, 85.2], stairs: [910.3, 120.5], harbor: [587.1, 94.4], rooftop: [493.8, 90.2],
  desert: [541.3, 67.8], soup: [189.7, 408.6], bread: [237.5, 413.3], concert: [155.7, 247.6],
  letter: [105.5, 241.9], light: [572.8, 250.2], strangers: [660.6, 264.7], windows: [621.3, 233.3],
  fitzroy: [706.8, 62.9], wind: [660.6, 84.2], glacier: [752.9, 88.2],
};

/** Density 2, zoom 1.2: 0.6 dp per world unit, names at the 11 dp floor. */
const GRAPH = buildGraph(POSITIONS, { dpPerWorld: 0.6, labelSize: 11 });

/**
 * The same screen zoomed in on three notebooks (2.2× the camera above): each
 * one with its pages around it, the two tags they share and the links between
 * their pages, spread out so every name reads. For a scene that explains the
 * graph instead of showing all of it.
 */
const CLOSEUP_POSITIONS: GraphPositions = {
  kyoto: [540, 300], firstday: [440, 222], temple: [642, 226], walking: [540, 410],
  letters: [800, 340], birthday: [868, 240], dear2030: [706, 440], promises: [872, 436],
  stories: [262, 380], lighthouse: [170, 300], map: [376, 468], library: [176, 470],
  "tag:viajes": [404, 326], "tag:gratitud": [668, 334],
};

/** The page whose story the close constellation tells, and where its star is. */
const STORY_PAGE = "walking";
const STORY_BOX = { left: 344, top: 108, width: 384, height: 384 };

const CLOSEUP = buildGraph(CLOSEUP_POSITIONS, { dpPerWorld: 1.1, labelSize: 12.5, near: true });
const STORY_NODE = CLOSEUP.nodes.find((node) => node.id === STORY_PAGE);
const STORY_STAR = [STORY_NODE?.x ?? 0, STORY_NODE?.y ?? 0] as const;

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

export default function ConstellationMockup({
  active,
  starCount,
  closeup = false,
  wide = false,
}: {
  /** On a 1280 × 800 dp screen: the same graph, 1.2 times larger, centred. */
  wide?: boolean;
  active: boolean;
  /** Zoomed in on three notebooks, with a page that keeps arriving. */
  closeup?: boolean;
  /** Stars of the sky; the default is the app's for an 800 dp tall screen. */
  starCount?: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const story = useConstellationStory(root, active && closeup);
  return (
    <div
      ref={root}
      data-graph-active={active ? "" : undefined}
      className="absolute inset-0 overflow-hidden bg-cosmos-void font-sans text-mockup-ink"
    >
      <MockupStarfield active={active} starCount={starCount} className="absolute inset-0 size-full" />

      <ScaledCanvas width={wide ? WIDE_W : W} height={wide ? WIDE_H : H}>
        <div
          className={wide ? "absolute top-[40px] left-[64px] origin-top-left scale-[1.2]" : "absolute inset-0"}
          style={{ width: W, height: H }}
        >
          <GraphSvg
            graph={closeup ? CLOSEUP : GRAPH}
            width={W}
            height={H}
            bornId={closeup ? STORY_PAGE : undefined}
            bornStage={story?.stage}
            build={!closeup}
          />
          {closeup && story ? <StorySheet story={story} box={STORY_BOX} star={STORY_STAR} /> : null}
        </div>

        <header className="absolute top-[40px] left-[72px] leading-[normal]">
          <p className="font-pixel text-[12px] leading-[14px] tracking-[3px] whitespace-pre text-star">
            {"NODOS  ·  VÍNCULOS"}
          </p>
          <p className="mt-[14px] font-serif text-[38px] leading-[44px] font-light tracking-[-0.4px] text-mockup-ink">
            Tu <span className="text-star italic">constelación</span>
          </p>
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
