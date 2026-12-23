"use client";

import { useRef } from "react";
import MockupStarfield from "@/components/MockupStarfield";
import { AppIcon } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { DEMO_ACCOUNT } from "@/lib/demoContent";
import StorySheet from "./StorySheet";
import { useConstellationStory } from "./constellationStory";
import {
  GRAPH_ICON,
  GraphSvg,
  StatCell,
  ToolButton,
  buildGraph,
  type GraphPositions,
} from "./constellationGraph";
import { PHONE_H, PHONE_W } from "./canvas";
import { ICON } from "./parts";

/**
 * The phone's Constelación (GraphViewScreen.kt, compact layout) on the
 * captures' 411 × 923 dp canvas: "NODOS · VÍNCULOS", the title alone, the four
 * tools, the account's figures, the search field, the folded legend and the
 * demo account's graph. The graph is the tablet's drawing (constellationGraph)
 * with the phone camera, laid out to be read: notebooks on staggered rows,
 * each with its pages fanned above it, and the tags between the rows.
 */

const POSITIONS: GraphPositions = {
  kyoto: [112.4, 417.3], sea: [138.1, 705.2], morning: [339.3, 419.5], reading: [256.7, 708.6],
  letters: [223.6, 415.3], october: [338.8, 608.3], projects: [316.4, 516.8], stories: [85.8, 319.7],
  dreams: [105.4, 613.4], sunsets: [200.5, 512.5], recipes: [200.8, 318], unforgettable: [316.9, 318.2],
  looking: [222.7, 610.2], patagonia: [84.2, 509.5],
  "tag:gratitud": [271.3, 369.9], "tag:viajes": [153.8, 467.9], "tag:fotografía": [273.5, 563.7], "tag:familia": [154.5, 366.4],
  "tag:ideas": [271.6, 466.5], "tag:naturaleza": [157.2, 565.6], "tag:sueños": [154.9, 663.9], "tag:libros": [272.1, 659.6],
  walking: [109.3, 387], temple: [136, 399], firstday: [85.9, 404.3], sea1: [152.4, 677.7],
  unsaid: [122.6, 678.7], alarm: [368.6, 419.7], skylight: [309.9, 416.2], tuesday: [355.6, 393.8],
  week: [326.7, 393.1], novels: [261.5, 678], poems: [285.5, 696.3], quotes: [233.4, 688.4],
  dear2030: [197.1, 396], birthday: [225.8, 384.6], promises: [251.5, 400.6], meteors: [320.9, 581],
  cold: [352.5, 578.5], garden: [291, 499.5], zine: [317.5, 485.7], ceramics: [343.5, 501.3],
  lighthouse: [100.9, 292.1], map: [71.5, 294.2], library: [119.5, 584.3], flying: [89.1, 587.5],
  ocean: [73.6, 613.6], stairs: [134.8, 610.2], harbor: [202.2, 479.9], rooftop: [228.5, 497],
  desert: [174.8, 494.5], soup: [189.2, 291.1], bread: [217.4, 293.9], concert: [333.6, 293],
  letter: [303.9, 289.7], light: [249.7, 598.3], strangers: [227.3, 578.8], windows: [199.2, 590.2],
  fitzroy: [112.9, 494.3], wind: [86.5, 477.9], glacier: [59.8, 491.7],
};

/** Phone density at the capture's zoom: stars measured on the capture. */
const GRAPH = buildGraph(POSITIONS, {
  dpPerWorld: 0.384,
  labelSize: 11,
  tips: { book: 10, page: 5.2, tag: 5.5 },
  labelAdvance: 0.46,
});

/** The phone's close up: the three notebooks of ConstellationMockup's, upright. */
const CLOSEUP_POSITIONS: GraphPositions = {
  kyoto: [206, 356], firstday: [112, 296], temple: [304, 300], walking: [206, 462],
  letters: [306, 592], birthday: [352, 500], dear2030: [236, 688], promises: [346, 704],
  stories: [104, 576], lighthouse: [84, 476], map: [150, 668], library: [78, 734],
  "tag:viajes": [96, 400], "tag:gratitud": [320, 404],
};

/** The page whose story the close constellation tells, and where its star is. */
const STORY_PAGE = "walking";
const STORY_BOX = { left: 18, top: 244, width: 375, height: 404 };

const CLOSEUP = buildGraph(CLOSEUP_POSITIONS, { dpPerWorld: 0.72, labelSize: 12, labelAdvance: 0.46, near: true });
const STORY_NODE = CLOSEUP.nodes.find((node) => node.id === STORY_PAGE);
const STORY_STAR = [STORY_NODE?.x ?? 0, STORY_NODE?.y ?? 0] as const;

export default function PhoneConstellation({
  active,
  starCount,
  closeup = false,
}: {
  active: boolean;
  starCount?: number;
  /** Zoomed in on three notebooks, with a page that keeps arriving. */
  closeup?: boolean;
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
      <ScaledCanvas width={PHONE_W} height={PHONE_H}>
        <GraphSvg
          graph={closeup ? CLOSEUP : GRAPH}
          width={PHONE_W}
          height={PHONE_H}
          bornId={closeup ? STORY_PAGE : undefined}
          bornStage={story?.stage}
          build={!closeup}
        />

        <p className="absolute top-[83px] left-[14px] font-pixel text-[12px] leading-[14px] tracking-[0.145em] whitespace-pre text-star">
          {"NODOS  ·  VÍNCULOS"}
        </p>
        <p className="absolute top-[105px] left-[14px] font-serif text-[33px] leading-[40px] font-light tracking-[-0.3px] text-mockup-ink">
          Constelación
        </p>
        <div className="absolute top-[78px] right-[14px] flex gap-[6.5px]">
          <ToolButton d={GRAPH_ICON.tag} selected />
          <ToolButton d={GRAPH_ICON.workspaces} />
          <ToolButton d={GRAPH_ICON.center} />
          <ToolButton d={GRAPH_ICON.filter} />
        </div>

        <div className="absolute top-[155px] left-1/2 flex -translate-x-1/2 items-center gap-[16px]">
          <StatCell value={DEMO_ACCOUNT.notebooks} label="CUADERNOS" />
          <span className="h-[24px] w-[0.5px] bg-mockup-ink/18" />
          <StatCell value={DEMO_ACCOUNT.pages} label="PÁGINAS" />
          <span className="h-[24px] w-[0.5px] bg-mockup-ink/18" />
          <StatCell value={DEMO_ACCOUNT.tags} label="ETIQUETAS" />
        </div>

        <div className="absolute top-[202px] right-[14px] left-[14px] flex h-[36px] items-center gap-[12px] rounded-full border-[0.5px] border-mockup-ink/14 bg-mockup-ink/[0.05] px-[16px]">
          <AppIcon d={GRAPH_ICON.search} size={16} className="text-mockup-ink/85" />
          <span className="text-[14.5px] text-mockup-ink-ghost">Buscar nodo, página o etiqueta…</span>
        </div>

        {/* The legend, folded: the phone keeps it behind this chevron. */}
        <span className="absolute top-[775.5px] left-[188.5px] flex size-[35px] items-center justify-center rounded-full border-[0.5px] border-mockup-ink/14 bg-mockup-ink/[0.1] text-mockup-ink/80">
          <AppIcon d={ICON.chevronUp} size={20} />
        </span>
        {closeup && story ? <StorySheet story={story} box={STORY_BOX} star={STORY_STAR} /> : null}
      </ScaledCanvas>
    </div>
  );
}
