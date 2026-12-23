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
 * with the phone camera, and every star stands where constellation.png shows
 * it: notebooks, tags and pages were located on the capture by colour.
 */

const POSITIONS: GraphPositions = {
  recipes: [275.8, 332], unforgettable: [137.1, 381.1], morning: [327.8, 401.9],
  reading: [249.9, 403.8], sunsets: [190.9, 424.8], patagonia: [84.2, 455.8],
  projects: [321.1, 474.1], looking: [106.3, 502.1], kyoto: [175.2, 519.2],
  dreams: [298.1, 547.4], stories: [104.6, 565.5], letters: [193.9, 571.6],
  sea: [284.4, 602.5], october: [107.6, 622.7],
  "tag:gratitud": [125.7, 420.6], "tag:libros": [270.1, 431.8], "tag:viajes": [293.5, 437.9],
  "tag:ideas": [264.6, 469.5], "tag:sueños": [301.1, 522.5], "tag:fotografía": [142.7, 523.4],
  "tag:naturaleza": [167.6, 552.8], "tag:familia": [309.1, 492.5],
  bread: [292, 299.4], soup: [305, 324.6], tuesday: [331.8, 357.7], concert: [117.5, 365.7],
  alarm: [353.9, 384.4], skylight: [357.7, 413.5], wind: [53.3, 444.2], light: [180.4, 480],
  firstday: [221.7, 501.1], stairs: [327.6, 533.3], flying: [320.6, 572.8], birthday: [189, 606.1],
  unsaid: [313, 623.8], cold: [106.7, 654.9], meteors: [75, 620.2], novels: [238.3, 383.4],
  quotes: [229.9, 452.2], walking: [181.3, 554.1], temple: [180.4, 503], sea1: [219.4, 593.9],
  week: [280.2, 454.9], poems: [272, 394.7], dear2030: [219.6, 545.5], promises: [238.3, 525.1],
  garden: [302.3, 459.6], zine: [241, 473.3], ceramics: [295.6, 484.6], lighthouse: [72.4, 569.9],
  map: [200.2, 506.1], library: [331.2, 555.2], ocean: [209.7, 561.3], harbor: [184.6, 465.3],
  rooftop: [153.7, 470.9], desert: [170.1, 398.1], letter: [171.6, 448.4], strangers: [71.6, 507.4],
  windows: [255.8, 501.5], fitzroy: [109.3, 465.1], glacier: [157.1, 526.3],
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
