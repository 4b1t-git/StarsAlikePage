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
import { PHONE_H, PHONE_W } from "./canvas";
import {
  ContinueCard,
  Cover,
  DateStamp,
  Figure,
  Greeting,
  ICON,
  NotebookCard,
  NotebookStamp,
  NotebookTools,
  PageSheet,
  PhotoButton,
  SectionRule,
} from "./parts";

/**
 * The phone's Inicio and open notebook (HomeScreen.kt, BookPagesScreen.kt) on
 * the captures' 411 × 923 dp canvas, for the demo account. The system bars
 * and the bottom bar are PhoneChrome, drawn above. Positions are the
 * captures' own (home_dark, home_cream, kioto_phone).
 */

const NOTEBOOKS = DEMO_NOTEBOOKS as readonly DemoNotebook[];

export function PhoneSurface({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-cosmos-void font-sans text-mockup-ink">
      <MockupStarfield active={active} className="absolute inset-0 size-full" />
      <ScaledCanvas width={PHONE_W} height={PHONE_H}>
        {children}
      </ScaledCanvas>
    </div>
  );
}

export function PhoneHome({ active }: { active: boolean }) {
  const line = useHomeLine();
  return (
    <PhoneSurface active={active}>
      <DateStamp className="absolute top-[82px] left-[24px]" />
      <Greeting className="absolute top-[117px] left-[24px] text-[35px] leading-[44px]" />
      {/* The line is drawn per page load and may take one line or two. What
          follows hangs from it, as in the app, so a second line pushes the
          screen down instead of running into the figures. Offsets below are
          from the end of a one line greeting (y 191). */}
      <div className="absolute inset-x-0 top-[171px]">
        <p className="mx-[24px] min-h-[20px] font-serif text-[16px] leading-[20px] text-mockup-ink-soft italic">
          {line}
        </p>
        <div className="relative">
          <div className="absolute top-[23px] left-[9.5px] flex w-[393px]">
            {[
              { value: DEMO_ACCOUNT.notebooks, label: "CUADERNOS" },
              { value: DEMO_ACCOUNT.words, label: "PALABRAS" },
              { value: DEMO_ACCOUNT.pages, label: "PÁGINAS" },
            ].map((figure, index) => (
              <span key={figure.label} className="relative flex w-[131px] justify-center">
                {index ? <span className="absolute top-[5px] left-0 h-[24px] w-px bg-mockup-hairline" /> : null}
                <Figure value={figure.value} label={figure.label} gap={7} />
              </span>
            ))}
          </div>

          <SectionRule label="ÚLTIMOS CUADERNOS" className="absolute top-[89px] right-[24px] left-[24px]" />
          <div className="absolute top-[127px] left-[38.5px] flex gap-[13.5px]">
            {NOTEBOOKS.slice(0, 3).map((notebook) => (
              <NotebookCard key={notebook.id} notebook={notebook} />
            ))}
          </div>

          <ContinueCard page={demoPage(DEMO_HOME.resume)} device="phone" className="absolute top-[382px] left-[24px] h-[220px] w-[363px]" />
        </div>
      </div>
    </PhoneSurface>
  );
}

export function PhoneNotebook({ active }: { active: boolean }) {
  const notebook = demoNotebook("kyoto");
  return (
    <PhoneSurface active={active}>
      <div className="absolute inset-x-0 top-[54px] h-[214px] overflow-hidden">
        <Cover notebook={notebook} width={PHONE_W} top={-200} />
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgb(0 0 0 / 0.08) 30%, rgb(0 0 0 / 0.55) 100%)" }}
        />
      </div>
      <PhotoButton className="top-[66px] left-[12px]">
        <AppIcon d={ICON.back} size={22} />
      </PhotoButton>
      <p className="absolute top-[168px] left-[21px] font-serif text-[30px] leading-[38px] text-white">
        {notebook.title}
      </p>
      <NotebookStamp count={notebook.pages.length} className="absolute top-[220px] left-[18px]" />

      <div className="absolute inset-x-0 top-[250px] bottom-0 rounded-t-[16px] bg-cosmos-void">
        <NotebookTools notebook={notebook} labelGap={39} className="absolute top-[48px] right-[16px] left-[16px]" />
        <div className="absolute top-[225px] left-[16px] grid w-[379px] grid-cols-2 gap-[14px]">
          {demoPagesOf(notebook.id).map((page) => (
            <PageSheet key={page.id} page={page} width={182.5} />
          ))}
        </div>
      </div>
    </PhoneSurface>
  );
}
