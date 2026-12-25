"use client";

import { useHomeLine } from "./useHomeLine";
import MockupStarfield from "@/components/MockupStarfield";
import { AppIcon } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import {
  DEMO_ACCOUNT,
  DEMO_HOME,
  DEMO_NOTEBOOKS,
  demoNotebook,
  demoPage,
  demoPagesOf,
  type DemoNotebook,
} from "@/lib/demoContent";
import {
  ContinueCard,
  Cover,
  DateStamp,
  Figure,
  Greeting,
  HubIcon,
  ICON,
  NotebookCard,
  NotebookStamp,
  NotebookTools,
  PageSheet,
  PhotoButton,
  SectionRule,
} from "./parts";
import { TABLET_H, TABLET_STARS, TABLET_W } from "./canvas";

/**
 * The tablet's Inicio and open notebook (HomeScreen.kt WideHomeContent,
 * BookPagesScreen.kt) for the demo account, on a 1280 × 800 dp tablet (a
 * Galaxy Tab S9+ held sideways), laid out as the app lays them out there:
 * sizes and positions are the tablet captures' own dp (tablet_home,
 * tablet_kioto, density 1.5) and the widths the app's weights give at 1280.
 * The rail and the system bars are drawn above by whoever shows the screen.
 */


const NOTEBOOKS = DEMO_NOTEBOOKS as readonly DemoNotebook[];

export function TabletSurface({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-cosmos-void font-sans text-mockup-ink">
      <MockupStarfield active={active} starCount={TABLET_STARS} className="absolute inset-0 size-full" />
      <ScaledCanvas width={TABLET_W} height={TABLET_H}>
        {children}
      </ScaledCanvas>
    </div>
  );
}

const FIGURES = [
  { value: DEMO_ACCOUNT.notebooks, label: "CUADERNOS", x: 1075 },
  { value: DEMO_ACCOUNT.words, label: "PALABRAS", x: 1159 },
  { value: DEMO_ACCOUNT.pages, label: "PÁGINAS", x: 1237 },
];

export function TabletHome({ active }: { active: boolean }) {
  const line = useHomeLine();
  return (
    <TabletSurface active={active}>
      <DateStamp className="absolute top-[43px] left-[72px]" />
      <Greeting className="absolute top-[74px] left-[70px] text-[47px] leading-[56px]" />
      <p className="absolute top-[142px] left-[72px] font-serif text-[16px] leading-[20px] text-mockup-ink-soft italic">
        {line}
      </p>

      {FIGURES.map((figure) => (
        <span key={figure.label} className="absolute top-[75px] flex w-[90px] -translate-x-1/2 justify-center" style={{ left: figure.x }}>
          <Figure value={figure.value} label={figure.label} gap={5} />
        </span>
      ))}
      {[1119, 1200].map((x) => (
        <span key={x} className="absolute top-[74px] h-[34px] w-px bg-mockup-hairline" style={{ left: x }} />
      ))}

      <SectionRule label="ÚLTIMOS CUADERNOS" action="VER TODOS →" className="absolute top-[183px] right-[25px] left-[72px]" />
      <div className="absolute top-[213px] left-[72px] flex gap-[16px]">
        {NOTEBOOKS.slice(0, 7).map((notebook) => (
          <NotebookCard key={notebook.id} notebook={notebook} />
        ))}
      </div>

      <SectionRule label="CONTINUAR ESCRIBIENDO" className="absolute top-[452px] right-[25px] left-[72px]" />
      <ContinueCard page={demoPage(DEMO_HOME.resume)} device="tablet" className="absolute top-[483px] left-[72px] h-[238px] w-[721px]" />

      <div className="absolute top-[483px] left-[813px] h-[111px] w-[442px] rounded-[18px] bg-mockup-raised">
        <p className="absolute top-[25px] left-[28px] font-pixel text-[10px] leading-[12px] tracking-[0.17em] text-star">
          MODO ENFOQUE
        </p>
        <p className="absolute top-[47px] left-[28px] font-serif text-[20px] leading-[26px] text-mockup-ink">
          Controla tu tiempo
        </p>
        <p className="absolute top-[78px] right-[24px] left-[28px] font-pixel text-[10px] leading-[12px] tracking-[0.125em] text-mockup-ink-soft">
          POMODORO · CONTROL Y TRAZABILIDAD DEL TIEMPO
        </p>
        <span className="absolute top-[20px] right-[22px] flex size-[40px] items-center justify-center rounded-full bg-mockup-ink/12 text-mockup-ink">
          <AppIcon d={ICON.clock} size={20} />
        </span>
      </div>

      {/* Nota rápida: the accent card under Modo enfoque (WideActionCard). */}
      <div className="absolute top-[610px] left-[813px] h-[111px] w-[442px] rounded-[18px] bg-star text-[#231609]">
        <p className="absolute top-[22px] left-[28px] font-pixel text-[10px] leading-[12px] tracking-[0.2em] opacity-70">
          CAPTURA AL VUELO
        </p>
        <p className="absolute top-[42px] left-[28px] font-serif text-[20px] leading-[23px]">Nota rápida</p>
        <p className="absolute top-[72px] left-[28px] font-sans text-[12.5px] leading-[17px] italic opacity-70">
          Una idea, una frase, antes de que se escape.
        </p>
        <span className="absolute top-[35px] right-[22px] flex size-[40px] items-center justify-center rounded-full bg-black/12">
          <AppIcon d={ICON.add} size={20} />
        </span>
      </div>
    </TabletSurface>
  );
}

export function TabletNotebook({ active }: { active: boolean }) {
  const notebook = demoNotebook("kyoto");
  const [title, accent] = [notebook.title.split(" ").slice(0, -1).join(" "), notebook.title.split(" ").at(-1)];
  const coverWidth = Math.max(340, 728 * (notebook.cover?.aspect ?? 1));
  return (
    <TabletSurface active={active}>
      {/* The pages lie on the screen's plain ground, without the sky. */}
      <span
        aria-hidden="true"
        className="absolute top-[32px] right-[8px] bottom-[40px] left-[80px] rounded-[16px] border-[0.5px] border-mockup-ink/12 bg-cosmos-void"
      />
      <div className="absolute top-[32px] left-[80px] h-[728px] w-[340px] overflow-hidden rounded-l-[16px] bg-cosmos-dust">
        {/* The photo fills the panel's height and is cropped at its sides. */}
        <Cover notebook={notebook} width={coverWidth} left={(340 - coverWidth) / 2} />
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgb(0 0 0 / 0.12) 0%, transparent 22%, transparent 58%, rgb(0 0 0 / 0.62) 100%)" }}
        />
        <PhotoButton className="top-[15px] left-[13px]">
          <AppIcon d={ICON.back} size={22} />
        </PhotoButton>
        <PhotoButton className="top-[15px] left-[286px]">
          <HubIcon size={20} />
        </PhotoButton>
        <p className="absolute top-[645px] left-[23px] font-serif text-[29px] leading-[38px] whitespace-nowrap text-white">
          {title} <span className="text-star italic">{accent}</span>
        </p>
        <NotebookStamp count={notebook.pages.length} className="absolute top-[696px] left-[20px]" />
      </div>

      <NotebookTools notebook={notebook} labelGap={26} className="absolute top-[50px] right-[28px] left-[440px]" />
      <div className="absolute top-[202px] left-[440px] grid w-[812px] grid-cols-4 gap-[14px]">
        {demoPagesOf(notebook.id).map((page) => (
          <PageSheet key={page.id} page={page} width={192.5} />
        ))}
      </div>

      <span className="absolute top-[681px] right-[32px] flex h-[54px] items-center gap-[12px] rounded-full bg-star pr-[24px] pl-[20px] font-serif text-[16px] font-semibold text-[#06060a] shadow-[0_10px_28px_rgb(0_0_0/0.4)]">
        <AppIcon d={ICON.add} size={24} />
        Nueva página
      </span>
    </TabletSurface>
  );
}
